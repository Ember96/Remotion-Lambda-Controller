import express from 'express';
import { selectTemplatesForPrompt, buildEnhancedPrompt } from './template-selector';

const router = express.Router();

// POST /templates/select - Get relevant templates for a prompt
router.post('/select', (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Missing prompt in request body'
      });
    }

    const templates = selectTemplatesForPrompt(prompt);
    const enhancedPrompt = buildEnhancedPrompt(prompt, templates);

    res.json({
      success: true,
      originalPrompt: prompt,
      enhancedPrompt,
      templates: templates.map(t => ({
        name: t.name,
        reason: t.reason
      }))
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

// GET /templates/list - Get all available templates
router.get('/list', (req, res) => {
  const { selectTemplatesForPrompt, allTemplates } = require('./template-selector');
  
  res.json({
    success: true,
    templates: allTemplates.map((t: any) => ({
      name: t.name,
      category: t.category,
      keywords: t.keywords,
      description: t.description
    }))
  });
});

export default router;