# 🎬 AI Video Generator 🚀

<div align="center">

[![Remotion](https://img.shields.io/badge/Remotion-000000?style=for-the-badge&logo=remotion&logoColor=white)](https://www.remotion.io/)
[![AWS Lambda](https://img.shields.io/badge/AWS_Lambda-FF9900?style=for-the-badge&logo=aws&logoColor=white)](https://aws.amazon.com/lambda/)
[![n8n](https://img.shields.io/badge/n8n-000000?style=for-the-badge&logo=n8n&logoColor=white)](https://n8n.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

**✨ An AI-powered video generation system that transforms prompts into beautiful videos in seconds! ✨**

[Features](#-features) • [Quick Start](#️-quick-start) • [API Docs](#-api-endpoints) • [Usage](#-usage-examples)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [🎯 Features](#-features)
- [⚡ Quick Start](#️-quick-start)
- [🔧 Environment Variables](#-environment-variables)
- [🚀 Usage Examples](#-usage-examples)
- [📚 Documentation](#-documentation)
- [🏗️ Project Structure](#️-project-structure)
- [🛠️ Available Scripts](#-available-scripts)
- [🎨 Templates](#-animation-templates)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 📖 Overview

This cutting-edge project combines **AI intelligence** with **video production** to create an automated video generation pipeline:

<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px; color: white; margin: 20px 0;">
<h3 align="center" style="color: white!important;">🔄 The Complete Workflow</h3>

1. 🤖 **AI Agent** (GPT-4) generates professional TypeScript/React code from your prompt
2. 🎨 **Template System** intelligently selects the perfect animation patterns
3. ✅ **Code Validator** ensures quality, security, and best practices
4. ☁️ **AWS Lambda** renders your video at scale in the cloud
5. 🧩 **n8n Integration** orchestrates the entire workflow visually

</div>

---

## 🎯 Features

| Feature | Description | Technology |
|---------|-------------|------------|
| 🤖 **AI-Powered Code Generation** | GPT-4 creates Remotion compositions automatically | OpenAI API |
| 🎨 **Smart Template System** | 7+ pre-built animation templates (hero layouts, staggered lists, split-screen, etc.) | React/Remotion |
| 🔌 **REST API Server** | Complete Express.js API for deployment and management | Express.js |
| ☁️ **Cloud Rendering** | Scalable AWS Lambda-based video rendering | AWS Lambda |
| 🔄 **Workflow Automation** | Visual workflow builder with n8n integration | n8n |
| 🛡️ **Code Validation** | Security checks, code quality, and error detection | Custom Validator |
| 💾 **Backup System** | Automatic backups before every deployment | Local/Cloud |
| 📊 **Status Monitoring** | Real-time deployment status and health checks | WebSocket/Polling |

---

## ⚡ Quick Start

### Prerequisites

<div align="left">

- ✅ **Node.js** 18+ ([Download](https://nodejs.org/))
- ✅ **AWS Account** with Lambda access ([Sign up](https://aws.amazon.com/))
- ✅ **n8n Instance** (self-hosted or [cloud](https://www.n8n.cloud/))
- ✅ **OpenAI API Key** ([Get one](https://platform.openai.com/api-keys))

</div>

### Installation

<div align="left">

```bash
# 1️⃣ Clone the repository
git clone <repository-url>
cd remotion-ai-video-generator

# 2️⃣ Install dependencies
npm ci --prefer-offline --no-audit

# 3️⃣ Set up environment configuration
cp .env.example .env
# 📝 Edit .env with your API keys and credentials
```

</div>

### ⚡ Lightning Fast Setup

Want to get running in **under 2 minutes**? Use our automated setup:

```bash
# Run the setup wizard
npm run setup:wizard

# Or deploy the API directly
npm run ai:deploy-api

# That's it! Your API is now live at http://localhost:3000 🌟
```

---

## 🛠️ Environment Variables

Create a `.env` file in the root directory with the following configuration:

<div style="background-color: #f6f8fa; padding: 16px; border-radius: 8px; border-left: 4px solid #0366d6;">

```bash
# ── AWS Configuration ─────────────────────────────────────
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=us-east-1

# ── OpenAI Configuration ──────────────────────────────────
OPENAI_API_KEY=sk-openai-api-key-here

# ── Server Configuration ─────────────────────────────────
PORT=3000
HOST=0.0.0.0
NODE_ENV=development

# ── Optional: Chrome Path (Linux/NixOS) ───────────────────
# REMOTION_CHROME_PATH=/run/current-system/sw/bin/chromium-browser
```

</div>

---

## 🚀 Usage Examples

### 1️⃣ Via REST API

<div align="left">

```bash
# Deploy a new video composition
curl -X POST http://localhost:3000/deploy \
  -H "Content-Type: application/json" \
  -d '{
    "code": "export const MyComposition = () => { /* your Remotion code */ }",
    "renderAfterDeploy": true,
    "inputProps": {
      "titleText": "Hello World",
      "descriptionText": "My first AI-generated video",
      "color": "#667eea"
    }
  }'
```

**Response:**
```json
{
  "success": true,
  "deploymentId": "abc123",
  "renderId": "xyz789",
  "message": "Code deployed and rendering started!"
}
```

</div>

### 2️⃣ Via n8n Webhook

<div align="left">

```bash
# Send a natural language prompt to n8n
curl -X POST http://your-n8n-server/webhook/ai-video-generator \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create an educational video about ABA therapy explaining the ABC model",
    "titleText": "Understanding ABA Therapy",
    "descriptionText": "Antecedent, Behavior, Consequence explained",
    "topic": "education"
  }'
```

</div>

### 3️⃣ Using the AI Agent Directly

<div align="left">

```bash
# Let the AI generate code based on a prompt
curl -X POST http://localhost:3000/ai/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create a promotional video for a coffee shop with animated text and logo",
    "template": "hero-layout",
    "duration": 30
  }'
```

</div>

---

## 📚 Documentation

<div align="center">

| Document | Description |
|----------|-------------|
| 📘 **[Project Guide](docs/PROJECT-DOCUMENTATION.md)** | Comprehensive project overview |
| 🚀 **[Deployment Guide](docs/DEPLOY-README.md)** | Step-by-step deployment instructions |
| 🎨 **[Template System](docs/TEMPLATE-SYSTEM.md)** | How to create and use templates |
| 🔄 **[n8n Setup](docs/N8N-QUICKSTART.md)** | Configure n8n workflows |
| ☁️ **[Lambda Direct](docs/LAMBDA-DIRECT-WORKFLOW.md)** | Lambda-only (no n8n) setup |
| 📋 **[Quick Copy](docs/QUICK-COPY.md)** | Copy-paste ready commands |
| 🌐 **[Remote Deployment](docs/REMOTE-DEPLOYMENT.md)** | Deploy to remote servers |

</div>

---

## 🏗️ Project Structure

```
AI-Video-Generator/
├── 📁 src/
│   ├── 🏗️ Composition.tsx              # Main Remotion composition entry
│   ├── 🔌 api/                         # API server and AI integration
│   │   ├── ai-deploy-api.ts           # Express API for deployment
│   │   ├── code-validator.ts          # Code validation and security
│   │   ├── template-selector.ts       # AI-powered template matching
│   │   └── ai-agent-default-message.ts # AI system prompt
│   ├── 🎨 templates/                   # Reusable animation templates
│   │   ├── hero-layout.tsx
│   │   ├── staggered-list.ts
│   │   ├── split-screen-layout.tsx
│   │   ├── educational-diagram.tsx
│   │   ├── spring-entrance.ts
│   │   ├── fade-in.ts
│   │   └── slide-entrance.ts
│   ├── 🎛️ controller.ts               # Deployment controller logic
│   ├── ☁️ lambda.ts                    # AWS Lambda handler
│   └── 📊 status-checker.ts           # Deployment status monitoring
├── 🛠️ scripts/                         # Utility and deployment scripts
├── 🔄 workflows/                       # n8n workflow definitions
│   ├── n8n-workflow.json
│   ├── n8n-workflow-enhanced.json
│   └── n8n-workflow-lambda-direct.json
├── ⚙️  package.json                    # Dependencies and npm scripts
├── 🎯 tsconfig.json                   # TypeScript configuration
├── 📖 README.md                       # This file
├── 📋 .env.example                    # Environment variables template
└── 📁 docs/                           # Detailed documentation
```

---

## 🛠️ Available Scripts

<div align="center">

| Command | Description |
|---------|-------------|
| `npm run start` | Start Remotion preview in development mode |
| `npm run ai:deploy-api` | 🚀 Start the deployment API server |
| `npm run render:local` | 🎬 Render video locally (no cloud) |
| `npm run invoke` | ☁️ Invoke Lambda function directly |
| `npm run deploy:controller` | 🚀 Deploy Lambda controller function |
| `npm run test:templates` | ✅ Test all animation templates |
| `npm run lint` | 🔍 Run ESLint to check code quality |

</div>

---

## 🎨 Animation Templates

<div align="center">

<h3>Available Templates</h3>

| Template | Type | Use Case | Preview |
|----------|------|----------|---------|
| **hero-layout** | 🎬 Layout | Product launches, intros | Large title + subtitle |
| **staggered-list** | 📝 List | Feature highlights | Animated bullet points |
| **split-screen** | 🖼️ Layout | Comparisons, before/after | Two-column layout |
| **educational-diagram** | 📚 Education | Tutorials, lessons | Structured content |
| **spring-entrance** | 💫 Motion | Dynamic entrances | Bouncy animations |
| **fade-in** | ✨ Simple | Subtle reveals | Smooth fade effects |
| **slide-entrance** | ➡️ Motion | Text reveals | Slide-in animations |

</div>

**Want to create your own template?** Check out our [Template System Guide](docs/TEMPLATE-SYSTEM.md)!

---

## 🤝 Contributing

We love contributions! Here's how you can help:

<div style="padding: 16px; background: #f6f8fa; border-radius: 8px;">

1. **🍴 Fork** the repository
2. **🌿 Create** a feature branch: `git checkout -b feature/AmazingFeature`
3. **💡 Develop** your feature with tests
4. **✅ Ensure** tests pass: `npm run lint`
5. **📤 Submit** a Pull Request with a clear description

**💡 Pro tips:**
- Follow the existing code style (TypeScript + React)
- Add tests for new features
- Update documentation if needed
- Keep commits focused and well-described

</div>

---

## 📄 License

<div align="center">

**MIT License** ⚖️

See the [LICENSE](LICENSE) file for details.

</div>

---

## 🙏 Support & Community

<div align="center">

- 📖 **Docs**: Check the `docs/` folder for detailed guides
- 🐛 **Issues**: Report bugs and request features on GitHub Issues
- 💬 **Discussions**: Join our community conversations
- 🌟 **Star**: If this project helped you, please give it a star!

</div>

---

<div align="center">

**Made with ❤️ and ☕ by the Remotion AI Team**

<i>"Transforming ideas into videos, one prompt at a time."</i>

</div>
