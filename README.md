# AI Video Generator

An AI-powered video generation system built with Remotion, AWS Lambda, and n8n workflow automation.

## Overview

This project enables automated video generation through an AI-driven workflow:

1. **AI Agent** generates TypeScript/React code based on your prompt
2. **Template System** selects appropriate animation patterns
3. **Validation** ensures code quality and security
4. **AWS Lambda** renders the video in the cloud
5. **n8n Integration** orchestrates the entire workflow

## Features

- **AI-Powered Code Generation**: Uses GPT-4 to generate Remotion compositions
- **Template System**: Pre-built animation templates (hero layouts, staggered lists, split-screen)
- **API Server**: Express.js API for deployment and management
- **AWS Lambda Rendering**: Scalable cloud-based video rendering
- **n8n Workflow Integration**: Visual workflow automation
- **Code Validation**: Ensures generated code meets requirements
- **Backup System**: Automatic backups before deployments

## Quick Start

### Prerequisites

- Node.js 18+
- AWS account with Lambda access
- n8n instance (self-hosted or cloud)
- OpenAI API key

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd remotion-ai-video-generator

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your credentials
```

### Environment Variables

Create a `.env` file with:

```bash
# AWS Configuration
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_REGION=us-east-1

# OpenAI
OPENAI_API_KEY=your_key

# Server Configuration
PORT=3000
HOST=0.0.0.0
NODE_ENV=production

# Optional: Chrome path for NixOS
REMOTION_CHROME_PATH=/run/current-system/sw/bin/chromium-browser
```

### Start the API Server

```bash
npm run ai:deploy-api
```

The API will be available at `http://localhost:3000`

### API Endpoints

- `POST /validate` - Validate code without deploying
- `POST /deploy` - Deploy new code (with optional render)
- `GET /current-code` - Get current Composition.tsx
- `GET /backups` - List available backups
- `POST /restore` - Restore from backup
- `POST /templates/select` - Get templates matching prompt
- `GET /templates/list` - List all templates

### Deploy to AWS Lambda

```bash
# Deploy the controller function
npm run deploy:controller

# Or use the simple version
npm run deploy:controller:simple
```

### n8n Workflow Setup

1. Import the workflow from `workflows/n8n-workflow-enhanced.json`
2. Configure your OpenAI credentials
3. Update HTTP nodes to point to your API server
4. Update the AI Agent system message with content from `src/api/ai-agent-default-message.ts`

## Project Structure

```
├── src/
│   ├── api/              # API server and AI integration
│   │   ├── ai-deploy-api.ts
│   │   ├── code-validator.ts
│   │   ├── template-selector.ts
│   │   └── ai-agent-default-message.ts
│   ├── components/       # React components
│   ├── templates/        # Animation templates
│   ├── utils/            # Utility functions
│   └── types/            # TypeScript types
├── scripts/              # Deployment and utility scripts
├── workflows/            # n8n workflow files
├── docs/                 # Documentation
├── infrastructure/       # Terraform/CDK configs (optional)
└── out/                  # Rendered video output
```

## Documentation

- [Project Documentation](docs/PROJECT-DOCUMENTATION.md) - Comprehensive guide
- [Deployment Guide](docs/DEPLOY-README.md) - Deployment instructions
- [Template System](docs/TEMPLATE-SYSTEM.md) - How templates work
- [N8N Quickstart](docs/N8N-QUICKSTART.md) - n8n setup guide
- [Lambda Direct Workflow](docs/LAMBDA-DIRECT-WORKFLOW.md) - Lambda-only setup

## Usage Example

### Via API

```bash
curl -X POST http://localhost:3000/deploy \
  -H "Content-Type: application/json" \
  -d '{
    "code": "export const MyComposition = ...",
    "renderAfterDeploy": true,
    "inputProps": {
      "titleText": "Hello World",
      "descriptionText": "My first video"
    }
  }'
```

### Via n8n Webhook

```bash
curl -X POST http://your-n8n-server/webhook/ai-video-generator \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create an educational video about ABA therapy",
    "titleText": "Understanding ABA",
    "descriptionText": "Learn the ABC model"
  }'
```

## Available Scripts

- `npm run start` - Start Remotion preview
- `npm run ai:deploy-api` - Start the deployment API
- `npm run render:local` - Render video locally
- `npm run invoke` - Invoke Lambda function
- `npm run deploy:controller` - Deploy Lambda controller
- `npm run test:templates` - Test template system
- `npm run lint` - Run ESLint

## Templates

Available animation templates:

- **hero-layout.tsx** - Large title with subtitle
- **staggered-list.ts** - Animated bullet points
- **split-screen-layout.tsx** - Two-column layout
- **educational-diagram.tsx** - Educational content layout
- **spring-entrance.ts** - Spring-based animations
- **fade-in.ts** - Simple fade animations
- **slide-entrance.ts** - Slide-in animations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `npm run lint`
5. Submit a pull request

## License

MIT

## Support

For issues and questions, please refer to the documentation in the `docs/` folder or create an issue in the repository.

---

**Note**: This project is under active development. The API and features may change.
