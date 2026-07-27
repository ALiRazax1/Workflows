# 🚀 Enterprise-Grade n8n Automation Workflows

<p align="center">

![n8n](https://img.shields.io/badge/n8n-Automation-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)
![Gemini](https://img.shields.io/badge/Google-Gemini%202.5%20Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HubSpot](https://img.shields.io/badge/HubSpot-CRM-FF7A59?style=for-the-badge&logo=hubspot&logoColor=white)
![Slack](https://img.shields.io/badge/Slack-API-4A154B?style=for-the-badge&logo=slack&logoColor=white)
![Discord](https://img.shields.io/badge/Discord-Webhooks-5865F2?style=for-the-badge&logo=discord&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</p>

Production-ready **n8n automation workflows** demonstrating modern AI integrations, CRM automation, DevOps monitoring, intelligent routing, and API orchestration.

These workflows showcase enterprise automation patterns including:

- 🤖 AI-powered decision making
- 🔗 REST API integrations
- 📊 Intelligent data transformation
- ⚡ Parallel workflow execution
- 📢 Multi-channel notifications
- 🧠 JavaScript data processing
- ☁️ CRM automation
- 🔄 Event-driven architecture

---

# 📂 Repository Structure

```text
.
├── README.md
└── workflows/
    ├── 01-ai-content-publisher.json
    ├── 02-devops-incident-monitor.json
    └── 03-ai-lead-enrichment.json
```

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **n8n** | Workflow Automation |
| **Google Gemini 2.5 Flash API** | AI Content Generation & Analysis |
| **JavaScript (Code Nodes)** | Data Processing & Parsing |
| **REST HTTP Requests** | External API Communication |
| **HubSpot CRM** | Lead Management |
| **Slack API** | Team Notifications |
| **Discord Webhooks** | Incident Alerts |
| **SMTP / Resend API** | Email Notifications |

---

# 📋 Workflow Portfolio

| # | Workflow | Description |
|---|----------|-------------|
| 01 | 🤖 AI Content Publisher & Scheduler | Automatically generates AI-powered social media content and schedules publishing. |
| 02 | 🚨 DevOps Incident Monitor & AI Diagnostic | Analyzes application errors with AI and sends multi-channel alerts. |
| 03 | 💼 AI Lead Enrichment & Qualification Engine | Scores inbound leads using AI and routes valuable prospects automatically. |

---

# 🤖 Workflow 01 — AI Content Publisher & Scheduler

## Overview

Automates social media content creation by combining webhook triggers, Google's Gemini AI, JavaScript processing, and scheduled publishing.

### Features

- AI-generated marketing content
- Markdown cleanup
- Text sanitization
- Automated scheduling
- Ready for multiple social platforms

---

## Architecture

```text
                 Incoming Request
                        │
                        ▼
               🌐 Webhook Trigger
                        │
                        ▼
      🤖 Gemini 2.5 Flash REST API
        Generate Marketing Content
                        │
                        ▼
          🧹 JavaScript Code Node
       Remove Markdown / Clean Text
                        │
                        ▼
          📅 Scheduled Dispatcher
                        │
                        ▼
           Social Media Platforms
```

---

## Pipeline

| Step | Node | Function |
|------|------|----------|
| 1 | Webhook Trigger | Receives publishing request |
| 2 | Gemini API | Generates content |
| 3 | JavaScript Code | Cleans markdown & formatting |
| 4 | Scheduled Dispatch | Publishes at scheduled time |

---

# 🚨 Workflow 02 — DevOps Incident Monitor & AI Diagnostic

## Overview

Receives production error payloads, performs AI-assisted diagnostics, and immediately distributes alerts through multiple communication channels.

---

## Features

- Error interception
- Stack trace normalization
- AI root-cause analysis
- Suggested fixes
- Discord notifications
- Email alerts
- JSON API responses

---

## Architecture

```text
                 Error Payload
                      │
                      ▼
           🚨 Webhook Error Listener
                      │
                      ▼
           📄 Stack Trace Parser
                      │
                      ▼
         🤖 Gemini 2.5 Flash API
       Root Cause Analysis + Fixes
                      │
          ┌───────────┼────────────┐
          ▼           ▼            ▼
    Discord Alert   Email Alert   JSON Response
     Webhook API    SMTP/Resend      HTTP 200
```

---

## Pipeline

| Step | Component | Purpose |
|------|-----------|---------|
| 1 | Error Webhook | Receives incidents |
| 2 | Parser | Normalizes stack traces |
| 3 | Gemini AI | Root cause analysis |
| 4A | Discord | Team notification |
| 4B | Email | Operations alert |
| 4C | HTTP Response | API acknowledgement |

---

# 💼 Workflow 03 — AI Lead Enrichment & Qualification Engine

## Overview

Evaluates inbound leads using AI research, enriches CRM records, scores prospects, and instantly routes enterprise-level opportunities.

---

## Features

- AI business research
- Company classification
- Lead quality scoring
- Name parsing
- Conditional routing
- Slack notifications
- HubSpot CRM integration

---

## Architecture

```text
             Lead Submission
                    │
                    ▼
            🌐 Lead Webhook
                    │
                    ▼
      🤖 Gemini 2.5 Flash API
 Company Research & Lead Scoring
                    │
                    ▼
      🧩 Parse Analysis (JS Code)
      Split Name + Parse JSON
                    │
                    ▼
          IF Score ≥ 80
      OR Enterprise Company?
            │             │
       YES  │             │ NO
            ▼             ▼
      Slack Alert     HubSpot CRM
            │
            └──────────────┐
                           ▼
                    HubSpot CRM
```

---

## Qualification Logic

| Condition | Action |
|-----------|--------|
| Score ≥ 80 | Slack Alert + HubSpot |
| Enterprise Company | Slack Alert + HubSpot |
| Otherwise | HubSpot CRM only |

---

## Pipeline

| Step | Node | Function |
|------|------|----------|
| 1 | Lead Webhook | Receives lead information |
| 2 | Gemini AI | Researches company |
| 3 | Parse Analysis | Parses JSON & splits names |
| 4 | IF Node | Evaluates lead quality |
| 5A | Slack | High-value notification |
| 5B | HubSpot | CRM enrichment |

---

# ⚙️ Installation

## 1. Prerequisites

Before importing the workflows, ensure you have:

- ✅ n8n instance
- ✅ Google Gemini 2.5 Flash API Key
- ✅ Slack OAuth Credentials
- ✅ HubSpot OAuth / Private App Token
- ✅ Discord Webhook URL
- ✅ SMTP Server or Resend API

---

## 2. Import Workflows

1. Open your **n8n Dashboard**
2. Click **Import from File**
3. Navigate to:

```text
/workflows
```

4. Import any of the following:

```text
01-ai-content-publisher.json

02-devops-incident-monitor.json

03-ai-lead-enrichment.json
```

5. Save the workflow.

6. Configure credentials.

7. Activate the workflow.

---

# 🔐 Environment Configuration

Replace placeholder values inside the corresponding nodes before activation.

| Placeholder | Replace With |
|-------------|--------------|
| `YOUR_API_KEY` | Gemini API Key |
| `YOUR_SLACK_CHANNEL_ID` | Slack Channel ID |
| `YOUR_HUBSPOT_TOKEN` | HubSpot Access Token |
| `YOUR_DISCORD_WEBHOOK` | Discord Webhook URL |
| `YOUR_SMTP_USERNAME` | SMTP Username |
| `YOUR_SMTP_PASSWORD` | SMTP Password |
| `YOUR_RESEND_API_KEY` | Resend API Key |

---

# 📦 External Services

| Service | Purpose |
|----------|---------|
| Google Gemini | AI generation & analysis |
| Slack | Team notifications |
| HubSpot | CRM automation |
| Discord | Incident alerts |
| SMTP / Resend | Email delivery |

---

# 🔄 Workflow Highlights

| Capability | Included |
|------------|----------|
| Webhooks | ✅ |
| REST APIs | ✅ |
| AI Automation | ✅ |
| JavaScript Code Nodes | ✅ |
| Conditional Logic | ✅ |
| Parallel Execution | ✅ |
| CRM Integration | ✅ |
| Notification Systems | ✅ |
| Data Parsing | ✅ |

---

# 📈 Enterprise Patterns Demonstrated

- Event-Driven Automation
- AI-Assisted Decision Making
- Fan-out Parallel Processing
- Conditional Routing
- Data Transformation
- API Orchestration
- CRM Automation
- Incident Response Automation
- Lead Qualification
- Content Automation

---

# 🚀 Future Enhancements

- Google Sheets Integration
- Airtable Support
- Microsoft Teams Notifications
- OpenAI Compatibility
- PostgreSQL Logging
- Workflow Metrics Dashboard
- Retry & Dead-Letter Queues
- Rate Limiting
- Secret Management
- CI/CD Deployment Pipelines

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Submit a Pull Request


---

# ⭐ Support

If you found these workflows useful:

- ⭐ Star the repository
- 🍴 Fork the project
- 💡 Share improvements

---

<p align="center">
<b>Built with ❤️ using n8n, Google Gemini, JavaScript, and modern workflow automation.</b>
</p>