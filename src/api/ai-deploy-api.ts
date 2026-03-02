import 'dotenv/config';
import express from 'express';
import { CodeValidator } from './code-validator';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';
import { deployFunction, deploySite, getOrCreateBucket } from '@remotion/lambda';
import { DISK, FUNCTION_NAME, RAM, REGION, SITE_NAME, TIMEOUT } from '../lambda';
import templateRouter from './template-api';

const execAsync = promisify(exec);
const app = express();
app.use(express.json({ limit: '50mb' }));

// Mount template router
app.use('/templates', templateRouter);

const COMPOSITION_PATH = path.join(process.cwd(), 'src', 'Composition.tsx');
const INDEX_PATH = path.join(process.cwd(), 'src', 'index.tsx');

// In-memory backup storage (RAM-based, auto-clears on restart)
const memoryBackups = new Map<string, string>();
const MAX_BACKUPS = 5;

// Helper to extract code from various formats
function extractCode(rawCode: any): string {
    // If it's an object, try to find a code property
    if (typeof rawCode === 'object' && rawCode !== null) {
        if (rawCode.code) return extractCode(rawCode.code);
        if (rawCode.text) return extractCode(rawCode.text);
        if (rawCode.content) return extractCode(rawCode.content);
        return String(rawCode);
    }

    // Convert to string
    let code = String(rawCode);

    // Find the actual code start (look for import, export, const, etc.)
    // This handles AI preamble text like "Here's the code:"
    const codeStartMarkers = [
        /^import\s+/m,
        /^export\s+/m,
        /^const\s+/m,
        /^interface\s+/m,
        /^type\s+/m,
        /^function\s+/m,
        /^class\s+/m
    ];

    let codeStartIndex = -1;
    for (const marker of codeStartMarkers) {
        const match = code.match(marker);
        if (match && match.index !== undefined) {
            if (codeStartIndex === -1 || match.index < codeStartIndex) {
                codeStartIndex = match.index;
            }
        }
    }

    if (codeStartIndex > 0) {
        code = code.substring(codeStartIndex);
    }

    // Remove markdown code blocks
    code = code.replace(/^```(?:tsx?|typescript|javascript|jsx)?\n/m, '');
    code = code.replace(/\n```$/m, '');
    code = code.replace(/^```(?:tsx?|typescript|javascript|jsx)?\n/gm, '');
    code = code.replace(/\n```\s*$/gm, '');

    return code.trim();
}

interface DeployRequest {
    code: string;
    renderAfterDeploy?: boolean;
    inputProps?: {
        titleText: string;
        descriptionText: string;
        audioUrl?: string;
    };
}

interface DeployResponse {
    success: boolean;
    message: string;
    validation?: {
        valid: boolean;
        errors: string[];
        warnings: string[];
    };
    backupTimestamp?: string;
    buildOutput?: string;
    deployOutput?: {
        functionName: string;
        serveUrl: string;
    };
    renderResult?: any;
    error?: string;
}

// Create backup of current Composition.tsx (stored in memory)
async function createBackup(): Promise<string> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const code = await fs.readFile(COMPOSITION_PATH, 'utf-8');
    
    memoryBackups.set(timestamp, code);
    
    // Keep only last MAX_BACKUPS backups
    if (memoryBackups.size > MAX_BACKUPS) {
        const keys = Array.from(memoryBackups.keys());
        const keysToDelete = keys.slice(0, keys.length - MAX_BACKUPS);
        keysToDelete.forEach(key => memoryBackups.delete(key));
    }
    
    return timestamp;
}

// Restore from backup (from memory)
async function restoreBackup(timestamp: string) {
    const code = memoryBackups.get(timestamp);
    if (!code) {
        throw new Error(`Backup ${timestamp} not found`);
    }
    await fs.writeFile(COMPOSITION_PATH, code, 'utf-8');
}

// Validate code
app.post('/validate', async (req, res) => {
    try {
        const { code } = req.body as { code: string };
        
        if (!code) {
            return res.status(400).json({
                success: false,
                message: 'Missing code in request body'
            });
        }

        const validator = new CodeValidator();
        const result = validator.validate(code);

        res.json({
            success: result.valid,
            message: result.valid ? 'Code is valid' : 'Code validation failed',
            validation: result
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: 'Validation error',
            error: err.message
        });
    }
});

// Deploy new code
app.post('/deploy', async (req, res) => {
    const response: DeployResponse = {
        success: false,
        message: ''
    };

    let backupTimestamp: string | null = null;

    try {
        const { code, renderAfterDeploy, inputProps } = req.body as DeployRequest;
        
        // Debug logging
        console.log('📨 Received request body type:', typeof req.body);
        console.log('📨 Code type:', typeof code);
        console.log('📨 Code is array:', Array.isArray(code));
        
        if (!code) {
            response.message = 'Missing code in request body';
            return res.status(400).json(response);
        }

        // Extract and clean code (handles objects, markdown blocks, etc.)
        const codeString = extractCode(code);
        
        console.log('📨 Extracted code length:', codeString.length);
        console.log('📨 Code preview:', codeString.substring(0, 100));
        
        // Step 1: Validate code
        console.log('🔍 Validating code...');
        const validator = new CodeValidator();
        const validation = validator.validate(codeString);
        response.validation = validation;

        if (!validation.valid) {
            response.message = 'Code validation failed';
            response.error = validation.errors.join(', ');
            return res.status(400).json(response);
        }

        // Step 2: Create backup
        console.log('💾 Creating backup...');
        backupTimestamp = await createBackup();
        response.backupTimestamp = backupTimestamp;

        // Step 3: Write new code
        console.log('✍️ Writing new Composition.tsx...');
        await fs.writeFile(COMPOSITION_PATH, codeString, 'utf-8');

        // Step 4: Deploy to Lambda (skipping local build - validation already passed)
        console.log('🚀 Deploying to Lambda...');
        console.log('🚀 Deploying to Lambda...');
        try {
            const { bucketName } = await getOrCreateBucket({ region: REGION });
            
            const { functionName, alreadyExisted } = await deployFunction({
                createCloudWatchLogGroup: true,
                memorySizeInMb: RAM,
                region: REGION,
                timeoutInSeconds: TIMEOUT,
                diskSizeInMb: DISK,
            });

            const { serveUrl } = await deploySite({
                bucketName,
                entryPoint: INDEX_PATH,
                siteName: SITE_NAME,
                region: REGION,
            });

            response.deployOutput = {
                functionName,
                serveUrl
            };

            console.log('✅ Deploy successful');
            console.log(`   Function: ${functionName}`);
            console.log(`   Site URL: ${serveUrl}`);

        } catch (deployErr: any) {
            // Note: We don't rollback on deploy failure because the code might still be valid
            // just deployment had issues
            response.message = 'Build succeeded but deploy failed';
            response.error = deployErr.message;
            return res.status(500).json(response);
        }

        // Step 6: Render video if requested
        if (renderAfterDeploy && inputProps && response.deployOutput) {
            console.log('🎬 Rendering video...');
            try {
                const { renderMediaOnLambda } = await import('@remotion/lambda/client');
                
                const renderResult = await renderMediaOnLambda({
                    region: REGION,
                    functionName: response.deployOutput.functionName,
                    serveUrl: response.deployOutput.serveUrl,
                    composition: 'HelloWorld',
                    inputProps: inputProps,
                    codec: 'h264',
                });

                response.renderResult = renderResult;
                console.log('✅ Render started:', renderResult.renderId);
            } catch (renderErr: any) {
                console.error('❌ Render failed:', renderErr.message);
                response.renderResult = { error: renderErr.message };
            }
        }

        response.success = true;
        response.message = renderAfterDeploy 
            ? 'Deployed and render initiated successfully'
            : 'Deployed successfully';

        res.json(response);

    } catch (err: any) {
        console.error('❌ Unexpected error:', err);
        
        // Try to restore backup on any error
        if (backupTimestamp) {
            try {
                await restoreBackup(backupTimestamp);
                console.log('✅ Restored backup after error');
            } catch (restoreErr) {
                console.error('❌ Failed to restore backup:', restoreErr);
            }
        }

        response.message = 'Deployment failed';
        response.error = err.message;
        res.status(500).json(response);
    }
});

// Get current Composition.tsx code
app.get('/current-code', async (req, res) => {
    try {
        const code = await fs.readFile(COMPOSITION_PATH, 'utf-8');
        res.json({
            success: true,
            code
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

// List backups
app.get('/backups', async (req, res) => {
    try {
        const backups = Array.from(memoryBackups.keys());
        res.json({
            success: true,
            backups: backups
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

// Restore from backup
app.post('/restore', async (req, res) => {
    try {
        const { backupTimestamp } = req.body as { backupTimestamp: string };
        
        if (!backupTimestamp) {
            return res.status(400).json({
                success: false,
                error: 'Missing backupTimestamp in request body'
            });
        }

        await restoreBackup(backupTimestamp);

        res.json({
            success: true,
            message: `Restored from ${backupTimestamp}`
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

const PORT = parseInt(process.env.PORT || '3000', 10);
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
    console.log(`🚀 AI Deploy API running on port ${PORT}`);
    console.log('');
    console.log('📦 Core Endpoints:');
    console.log(`  POST http://localhost:${PORT}/validate          - Validate code only`);
    console.log(`  POST http://localhost:${PORT}/deploy            - Deploy new code`);
    console.log(`  GET  http://localhost:${PORT}/current-code      - Get current Composition.tsx`);
    console.log(`  GET  http://localhost:${PORT}/backups           - List available backups`);
    console.log(`  POST http://localhost:${PORT}/restore            - Restore from backup`);
    console.log('');
    console.log('🎨 Template Endpoints (NEW):');
    console.log(`  POST http://localhost:${PORT}/templates/select  - Get templates for prompt`);
    console.log(`  GET  http://localhost:${PORT}/templates/list    - List all templates`);
    console.log('');
});

export default app;
