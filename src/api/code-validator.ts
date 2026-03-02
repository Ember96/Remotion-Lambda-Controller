import * as ts from 'typescript';

export interface ValidationResult {
    valid: boolean;
    errors: string[];
    warnings: string[];
}

export class CodeValidator {
    private forbiddenImports = [
        'fs', 'path', 'child_process', 'os', 'crypto',
        'http', 'https', 'net', 'dgram', 'cluster',
        'worker_threads', 'vm', 'eval', 'Function',
        'require', 'import'
    ];

    private requiredInterface = 'React.FC<{';
    private requiredProps = ['titleText', 'descriptionText', 'audioUrl'];

    validate(code: string): ValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];

        // 1. Syntax validation
        const syntaxCheck = this.checkSyntax(code);
        if (!syntaxCheck.valid) {
            errors.push(`Syntax Error: ${syntaxCheck.error}`);
            return { valid: false, errors, warnings };
        }

        // 2. Check for forbidden imports
        this.forbiddenImports.forEach(imp => {
            const regex = new RegExp(`import\\s+.*\\s+from\\s+['"]${imp}['"]`, 'g');
            if (regex.test(code)) {
                errors.push(`Forbidden import detected: ${imp}`);
            }
        });

        // 3. Check for forbidden keywords
        const forbiddenKeywords = ['eval(', 'Function(', 'setTimeout', 'setInterval', 'fetch('];
        forbiddenKeywords.forEach(keyword => {
            if (code.includes(keyword)) {
                warnings.push(`Potentially unsafe keyword detected: ${keyword}`);
            }
        });

        // 4. Verify React component structure
        if (!code.includes('export const MyComposition')) {
            errors.push('Missing "export const MyComposition" - component must be exported');
        }

        // 5. Verify required props interface
        if (!this.requiredProps.every(prop => code.includes(prop))) {
            const missing = this.requiredProps.filter(prop => !code.includes(prop));
            errors.push(`Missing required props in interface: ${missing.join(', ')}`);
        }

        // 6. Verify Remotion imports
        const requiredImports = ['remotion', 'AbsoluteFill'];
        if (!requiredImports.some(imp => code.includes(imp))) {
            warnings.push('Missing Remotion imports - component may not work properly');
        }

        // 7. Check for infinite loops (basic check)
        const loopPatterns = [
            /while\s*\(\s*true\s*\)/g,
            /for\s*\(\s*;\s*;\s*\)/g,
        ];
        loopPatterns.forEach(pattern => {
            if (pattern.test(code)) {
                errors.push('Potential infinite loop detected');
            }
        });

        // 8. Check file size (prevent massive files)
        if (code.length > 50000) {
            warnings.push('Code file is very large (>50KB), may cause performance issues');
        }

        return {
            valid: errors.length === 0,
            errors,
            warnings
        };
    }

    private checkSyntax(code: string): { valid: boolean; error?: string } {
        try {
            // Validate code is a string
            if (typeof code !== 'string') {
                return { valid: false, error: `Expected string, got ${typeof code}` };
            }

            // Check for empty or whitespace-only code
            if (!code || code.trim().length === 0) {
                return { valid: false, error: 'Code is empty' };
            }

            // Use TypeScript compiler to check syntax
            const result = ts.transpileModule(code, {
                compilerOptions: {
                    module: ts.ModuleKind.CommonJS,
                    target: ts.ScriptTarget.ES2020,
                    noEmit: true,
                    strict: true,
                },
            });

            if (result.diagnostics && result.diagnostics.length > 0) {
                const errors = result.diagnostics.map(d => 
                    ts.flattenDiagnosticMessageText(d.messageText, '\n')
                );
                return { valid: false, error: errors.join(', ') };
            }

            return { valid: true };
        } catch (err: any) {
            return { valid: false, error: err.message };
        }
    }

    sanitize(code: string): string {
        // Remove any eval or Function calls
        return code
            .replace(/eval\s*\(/gi, '// BLOCKED: eval(')
            .replace(/new\s+Function\s*\(/gi, '// BLOCKED: Function(')
            .replace(/setTimeout\s*\(/gi, '// BLOCKED: setTimeout(')
            .replace(/setInterval\s*\(/gi, '// BLOCKED: setInterval(');
    }
}

// Example usage
if (require.main === module) {
    const validator = new CodeValidator();
    
    const testCode = `
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const MyComposition: React.FC<{
    titleText: string;
    descriptionText: string;
    audioUrl?: string;
}> = ({ titleText, descriptionText, audioUrl }) => {
    const frame = useCurrentFrame();
    return <AbsoluteFill>{titleText}</AbsoluteFill>;
};
`;

    const result = validator.validate(testCode);
    console.log('Validation Result:', result);
}
