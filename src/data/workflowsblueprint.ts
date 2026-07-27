const leadQualificationJson = {
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "new-lead-email",
        "options": {}
      },
      "id": "2ad835e8-172d-4c98-b0eb-6aeac522cd9a",
      "name": "Lead Webhook1",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [
        -1056,
        192
      ],
      "webhookId": "18ea1a52-4c00-40fa-ae83-7b85738d55ab"
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=YOUR_GEMINI_API_KEY",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [
            {
              "name": "Content-Type",
              "value": "application/json"
            }
          ]
        },
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={\n  \"generationConfig\": {\n    \"responseMimeType\": \"application/json\"\n  },\n  \"contents\": [\n    {\n      \"role\": \"user\",\n      \"parts\": [\n        {\n          \"text\": \"You are a B2B lead qualification assistant. Analyze the company website and estimate business size. Return ONLY JSON with keys: company, businessSize, score, summary. businessSize must be Small, Medium, or Enterprise. score must be an integer between 0 and 100.\\n\\nLead Details:\\nLead Name: {{ $json.body.name }}\\nEmail: {{ $json.body.email }}\\nCompany Website: {{ $json.body.website }}\"\n        }\n      ]\n    }\n  ]\n}",
        "options": {}
      },
      "id": "e0885e6d-5a94-40c8-8075-b0a948dc23ee",
      "name": "Analyze Company1",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        -736,
        192
      ]
    },
    {
      "parameters": {
        "jsCode": "const items = [];\n\nfor (const item of $input.all()) {\n  let rawText = item.json.candidates?.[0]?.content?.parts?.[0]?.text ?? '{}';\n  rawText = rawText.replace(/```json\\s*|```/g, '').trim();\n  \n  let analysis = {};\n  try {\n    analysis = JSON.parse(rawText);\n  } catch (err) {\n    analysis = {\n      company: 'Unknown',\n      businessSize: 'Small',\n      score: 0,\n      summary: 'Failed to parse AI response.'\n    };\n  }\n\n  const webhookData = $(\"Lead Webhook1\").first().json.body || {};\n  \n  const fullName = webhookData.name || 'Unknown Lead';\n  const nameParts = fullName.trim().split(' ');\n  const firstName = nameParts[0] || 'Unknown';\n  const lastName = nameParts.slice(1).join(' ') || 'Lead';\n\n  items.push({\n    json: {\n      lead: {\n        rawName: fullName,\n        firstName: firstName,\n        lastName: lastName,\n        email: webhookData.email || '',\n        website: webhookData.website || ''\n      },\n      analysis: {\n        company: analysis.company || 'Unknown',\n        businessSize: analysis.businessSize || 'Small',\n        score: Number(analysis.score) || 0,\n        summary: analysis.summary || ''\n      }\n    }\n  });\n}\n\nreturn items;"
      },
      "id": "3fe3fb16-69b9-4b6b-943f-d2ef0f6a71bb",
      "name": "Parse Analysis1",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        -416,
        192
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": false,
            "leftValue": "",
            "typeValidation": "strict",
            "version": 1
          },
          "combinator": "or",
          "conditions": [
            {
              "leftValue": "={{ $json.analysis.score }}",
              "operator": {
                "type": "number",
                "operation": "largerEqual"
              },
              "rightValue": 80
            },
            {
              "leftValue": "={{ $json.analysis.businessSize }}",
              "operator": {
                "type": "string",
                "operation": "equals"
              },
              "rightValue": "Enterprise"
            }
          ]
        },
        "options": {}
      },
      "id": "7e94852d-e003-44da-b959-ffa8b902eba8",
      "name": "High Value?1",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        -112,
        192
      ]
    },
    {
      "parameters": {
        "select": "channel",
        "channelId": {
          "__rl": true,
          "value": "YOUR_SLACK_CHANNEL_OR_USER_ID",
          "mode": "id"
        },
        "text": "=🔥 High-Value Lead Alert!\nName: {{ $json.lead.firstName }} {{ $json.lead.lastName }}\nCompany: {{ $json.analysis.company }} ({{ $json.analysis.businessSize }})\nScore: {{ $json.analysis.score }}/100\nSummary: {{ $json.analysis.summary }}",
        "otherOptions": {}
      },
      "id": "0cc1ce26-e213-4f50-85a7-d3a68904833e",
      "name": "Notify Premium Slack1",
      "type": "n8n-nodes-base.slack",
      "typeVersion": 2.2,
      "position": [
        160,
        -128
      ],
      "webhookId": "c21958fb-c531-44a7-b99a-cf8d7fb7506c",
      "credentials": {
        "slackApi": {
          "id": "YOUR_SLACK_CREDENTIAL_ID",
          "name": "Slack account"
        }
      }
    },
    {
      "parameters": {
        "authentication": "appToken",
        "email": "={{ $json.lead.email }}",
        "additionalFields": {
          "firstName": "={{ $json.lead.firstName }}",
          "lastName": "={{ $json.lead.lastName }}"
        },
        "options": {}
      },
      "id": "ebb31580-9029-4c49-bddc-e417f9d822de",
      "name": "Create HubSpot Contact1",
      "type": "n8n-nodes-base.hubspot",
      "typeVersion": 2,
      "position": [
        176,
        144
      ],
      "credentials": {
        "hubspotAppToken": {
          "id": "YOUR_HUBSPOT_CREDENTIAL_ID",
          "name": "HubSpot account"
        }
      }
    },
    {
      "parameters": {
        "authentication": "appToken",
        "email": "={{ $json.lead.email }}",
        "additionalFields": {
          "firstName": "={{ $json.lead.firstName }}",
          "lastName": "={{ $json.lead.lastName }}"
        },
        "options": {}
      },
      "id": "8f12e263-1b99-417c-b666-31aa9608470b",
      "name": "Create Standard Contact1",
      "type": "n8n-nodes-base.hubspot",
      "typeVersion": 2,
      "position": [
        208,
        336
      ],
      "credentials": {
        "hubspotAppToken": {
          "id": "YOUR_HUBSPOT_CREDENTIAL_ID",
          "name": "HubSpot account"
        }
      }
    },
    {
      "parameters": {
        "content": "⚙️ SETUP & CREDENTIALS GUIDE\n---\n\n1. WEBHOOK TRIGGER SETUP:\n   - Path: `new-lead-email`\n   - Test Payload format (POST):\n     {\n       \"name\": \"Jane Doe\",\n       \"email\": \"jane.doe@example.com\",\n       \"website\": \"https://example.com\"\n     }\n\n2. GOOGLE GEMINI API SETUP:\n   - In \"Analyze Company\" (HTTP Request Node), replace `YOUR_GEMINI_API_KEY` in the URL:\n     `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=YOUR_API_KEY`\n\n3. SLACK INTEGRATION:\n   - Authenticate \"Notify Premium Slack\" node with your Slack API Credentials / OAuth Token.\n   - Select your target Slack Channel/DM ID (e.g., `YOUR_SLACK_CHANNEL_OR_USER_ID`).\n\n4. HUBSPOT CRM INTEGRATION:\n   - Authenticate both \"Create HubSpot Contact\" and \"Create Standard Contact\" using your HubSpot Private App Token.\n   - Ensures `email`, `firstName`, `lastName`, and `company` are mapped from `Parse Analysis`.",
        "height": 304,
        "width": 560
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -1168,
        -128
      ],
      "typeVersion": 1,
      "id": "f2dcc52c-d771-48e9-b57f-9226320ceee7",
      "name": "Sticky Note"
    },
    {
      "parameters": {
        "content": "📌 WORKFLOW #3: AI LEAD ENRICHMENT & QUALIFICATION ENGINE\n---\nOVERVIEW:\nThis workflow captures raw lead submissions, uses Google Gemini 2.5 Flash to \nevaluate the company website and assign a qualification score (0-100), \nand conditionally routes high-value leads to Slack and HubSpot CRM in parallel.\n\nWORKFLOW PIPELINE:\n1. Lead Webhook             --> Captures incoming lead POST payload (Name, Email, Domain).\n2. Analyze Company          --> Sends domain context to Gemini 2.5 Flash for evaluation.\n3. Parse Analysis           --> Sanitizes AI JSON, splits full names, & merges lead context.\n4. High Value? (IF Node)    --> Evaluates Score >= 80 OR Business Size == \"Enterprise\".\n5. High-Value Path (True)   --> Parallel trigger to Slack Alert & HubSpot CRM Contact Creation.\n6. Standard Path (False)    --> Creates standard contact in HubSpot CRM (No Slack noise).",
        "height": 304,
        "width": 576,
        "color": 4
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -608,
        -128
      ],
      "typeVersion": 1,
      "id": "b7c026df-c45c-4688-ad71-723db43677c1",
      "name": "Sticky Note1"
    }
  ],
  "connections": {
    "Lead Webhook1": {
      "main": [
        [
          {
            "node": "Analyze Company1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Analyze Company1": {
      "main": [
        [
          {
            "node": "Parse Analysis1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Parse Analysis1": {
      "main": [
        [
          {
            "node": "High Value?1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "High Value?1": {
      "main": [
        [
          {
            "node": "Notify Premium Slack1",
            "type": "main",
            "index": 0
          },
          {
            "node": "Create HubSpot Contact1",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Create Standard Contact1",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "pinData": {
    "Lead Webhook1": [
      {
        "headers": {
          "host": "YOUR_N8N_DOMAIN",
          "connection": "keep-alive",
          "content-length": "117",
          "sec-ch-ua-platform": "\"Windows\"",
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36",
          "accept": "application/json, text/plain, */*",
          "sec-ch-ua": "\"Not;A=Brand\";v=\"8\", \"Chromium\";v=\"150\", \"Brave\";v=\"150\"",
          "content-type": "application/json",
          "sec-ch-ua-mobile": "?0",
          "sec-gpc": "1",
          "accept-language": "en-US,en;q=0.8",
          "origin": "https://apirequest.io",
          "sec-fetch-site": "cross-site",
          "sec-fetch-mode": "cors",
          "sec-fetch-dest": "empty",
          "accept-encoding": "gzip, deflate, br, zstd"
        },
        "params": {},
        "query": {},
        "body": {
          "name": "Jane Doe",
          "email": "jane.doe@example.com",
          "website": "https://example.com"
        },
        "webhookUrl": "http://YOUR_N8N_DOMAIN/webhook-test/new-lead-email",
        "executionMode": "test"
      }
    ],
    "Analyze Company1": [
      {
        "candidates": [
          {
            "content": {
              "parts": [
                {
                  "text": "{\n  \"company\": \"Example Corp\",\n  \"businessSize\": \"Enterprise\",\n  \"score\": 98,\n  \"summary\": \"Example Corp is a globally recognized platform. Their extensive reach firmly categorizes them as an Enterprise-level business.\"\n}"
                }
              ],
              "role": "model"
            },
            "finishReason": "STOP",
            "index": 0
          }
        ],
        "usageMetadata": {
          "promptTokenCount": 90,
          "candidatesTokenCount": 121,
          "totalTokenCount": 623,
          "promptTokensDetails": [
            {
              "modality": "TEXT",
              "tokenCount": 90
            }
          ],
          "thoughtsTokenCount": 412,
          "serviceTier": "standard"
        },
        "modelVersion": "gemini-2.5-flash",
        "responseId": "REDACTED_RESPONSE_ID"
      }
    ]
  },
  "meta": {
    "templateCredsSetupCompleted": true,
    "instanceId": "REDACTED_INSTANCE_ID"
  }
}


const automatedError = {
  "nodes": [
    {
      "parameters": {
        "path": "devops-error-monitor",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "1e0e8077-c229-4314-aefe-04315fed4469",
      "name": "Webhook Error Listener",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [
        -1264,
        -32
      ],
      "webhookId": "devops-error-monitor",
      "httpMethod": "POST",
      "path": "devops/error-monitor",
      "responseMode": "lastNode",
      "options": {}
    },
    {
      "parameters": {
        "jsCode": "const results = [];\n\nfor (const item of $input.all()) {\n  const body = item.json;\n\n  const rawError = body.error || body.stack || body.message || '';\n  const firstLine = rawError.split('\\n')[0] || 'Unknown Error';\n  const matches = rawError.match(/at\\s+(.+)/g) || [];\n\n  results.push({\n    json: {\n      application: body.application || 'Unknown Application',\n      environment: body.environment || 'production',\n      severity: body.severity || 'error',\n      timestamp: body.timestamp || new Date().toISOString(),\n      errorTitle: firstLine,\n      stackTrace: rawError,\n      stackFrames: matches,\n      host: body.host || 'Unknown Host'\n    }\n  });\n}\n\nreturn results;"
      },
      "id": "8d8f99af-91d1-4b6b-aa64-5612d2509031",
      "name": "Parse Stack Trace",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        -992,
        -32
      ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "=https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=YOUR_GEMINI_API_KEY",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [
            {
              "name": "Content-Type",
              "value": "application/json"
            }
          ]
        },
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={{ JSON.stringify({ contents: [ { parts: [ { text: \"You are a DevOps debugging assistant. Analyze this server error and provide probable root causes, debugging steps, and recommended fixes in concise Markdown format.\\n\\nApplication: \" + $json.application + \"\\nEnvironment: \" + $json.environment + \"\\nHost: \" + $json.host + \"\\nError: \" + $json.errorTitle + \"\\n\\nStack Trace:\\n\" + $json.stackTrace } ] } ] }) }}",
        "options": {}
      },
      "id": "00f6adaf-8bc2-4898-b6a6-c430fafea561",
      "name": "AI Debug Assistant (Gemini)",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4,
      "position": [
        -688,
        -32
      ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "YOUR_DISCORD_WEBHOOK_URL",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={{ $json.plainText.toJsonString() }}",
        "options": {}
      },
      "id": "606bdedd-650d-4fa4-89ca-e6891d9e4d73",
      "name": "Send Discord Alert",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4,
      "position": [
        -48,
        -128
      ]
    },
    {
      "parameters": {
        "fromEmail": "onboarding@resend.dev",
        "toEmail": "your-email@example.com",
        "subject": "🚨 Production Error Detected",
        "html": "=<h2>🚨 Production Error Detected</h2>\n<p><strong>App:</strong> {{ $('Parse Stack Trace').item.json.application }}</p>\n<p><strong>Environment:</strong> {{ $('Parse Stack Trace').item.json.environment }}</p>\n<p><strong>Error:</strong> {{ $('Parse Stack Trace').item.json.errorTitle }}</p>\n<h3>AI Diagnosis</h3>\n<pre>{{ $json.plainText }}</pre>",
        "options": {
          "appendAttribution": false
        }
      },
      "id": "430a2d96-e3b4-46d3-9d06-a83546926598",
      "name": "Send Email Alert",
      "type": "n8n-nodes-base.emailSend",
      "typeVersion": 2.1,
      "position": [
        -48,
        80
      ],
      "webhookId": "3bc4392c-e043-464a-be8a-23c9045c3513",
      "credentials": {
        "smtp": {
          "id": "YOUR_SMTP_CREDENTIAL_ID",
          "name": "SMTP account"
        }
      }
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={\"status\":\"received\",\"processed\":true}",
        "options": {}
      },
      "id": "aff6a868-7e7b-4e56-9e86-eacdfa4ced1b",
      "name": "Webhook Response",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1,
      "position": [
        288,
        -32
      ]
    },
    {
      "parameters": {
        "jsCode": "const results = [];\n\nfor (const item of $input.all()) {\n  // Grab the raw text from Gemini's response\n  let text = item.json.candidates?.[0]?.content?.parts?.[0]?.text || '';\n\n  if (text) {\n    text = text\n      // Remove code blocks (```code```)\n      .replace(/```[\\s\\S]*?```/g, '')\n      // Remove headers (# Header, ## Subheader)\n      .replace(/^#{1,6}\\s+/gm, '')\n      // Remove bold and italics (**text**, *text*, __text__, _text_)\n      .replace(/(\\*\\*|__)(.*?)\\1/g, '$2')\n      .replace(/(\\*|_)(.*?)\\1/g, '$2')\n      // Remove inline code (`code`)\n      .replace(/`([^`]+)`/g, '$1')\n      // Remove links ([text](url)) -> keeps just \"text\"\n      .replace(/\\[([^\\]]+)\\]\\([^\\)]+\\)/g, '$1')\n      // Remove blockquotes (> quote)\n      .replace(/^\\s*>\\s+/gm, '')\n      // Remove bullet list markers (*, -, +)\n      .replace(/^\\s*[\\*\\-\\+]\\s+/gm, '')\n      // Remove numbered list markers (1., 2.)\n      .replace(/^\\s*\\d+\\.\\s+/gm, '')\n      // Clean up extra blank lines\n      .replace(/\\n{3,}/g, '\\n\\n')\n      .trim();\n  }\n\n  results.push({\n    json: {\n      plainText: text\n    }\n  });\n}\n\nreturn results;"
      },
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        -432,
        -32
      ],
      "id": "337b5941-0f41-4333-966d-e5e8df00b8d8",
      "name": "Code in JavaScript"
    },
    {
      "parameters": {
        "content": "📌 WORKFLOW #2: DEVOPS INCIDENT MONITOR & AI DIAGNOSTIC\n---\nOVERVIEW:\nThis workflow captures automated error payloads, parses stack trace frames,\nand uses Google Gemini AI to perform automated root-cause analysis and \ngenerate actionable remediation steps. Diagnoses are dispatched in parallel\nvia Discord webhooks and SMTP email alerts.\n\nWORKFLOW PIPELINE:\n1. Webhook Error Listener   --> Receives incoming crash/error POST payload.\n2. Parse Stack Trace        --> Normalizes error logs & extracts stack frames.\n3. AI Debug Assistant       --> Sends context to Gemini 2.5 Flash for diagnosis.\n4. Clean AI Markdown        --> Strips AI Markdown formatting into clean plain text.\n5. Discord & Email Alerts   --> Fanned-out parallel multi-channel notifications.\n6. Webhook Response         --> Returns standard HTTP 200 JSON receipt.",
        "height": 480,
        "width": 624
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -1328,
        -528
      ],
      "typeVersion": 1,
      "id": "8081898d-3dd7-48bf-986c-78c5dae447bc",
      "name": "Sticky Note"
    },
    {
      "parameters": {
        "content": "⚙️ SETUP & CREDENTIALS GUIDE\n---\n\n1. WEBHOOK RESPONSE MODE:\n   - Ensure \"Webhook Error Listener\" has Response Mode set to:\n     `Using 'Respond to Webhook' Node`\n\n2. GOOGLE GEMINI API SETUP:\n   - Update URL in \"AI Debug Assistant (Gemini)\":\n     `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=YOUR_API_KEY`\n\n3. DISCORD NOTIFICATIONS:\n   - Paste your Discord Channel Webhook URL into the \"Send Discord Alert\" HTTP Request node.\n\n4. EMAIL (RESEND / SMTP):\n   - Configure SMTP Credentials in \"Send Email Alert\":\n     • Host: smtp.resend.com | Port: 465 (SSL)\n     • From Email: onboarding@resend.dev (Testing) OR verified domain email.\n     • To Email: Your verified recipient inbox.",
        "height": 432,
        "width": 976,
        "color": 4
      },
      "type": "n8n-nodes-base.stickyNote",
      "position": [
        -688,
        -528
      ],
      "typeVersion": 1,
      "id": "35a90d18-ab25-462a-b979-f4dda686db67",
      "name": "Sticky Note1"
    }
  ],
  "connections": {
    "Webhook Error Listener": {
      "main": [
        [
          {
            "node": "Parse Stack Trace",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Parse Stack Trace": {
      "main": [
        [
          {
            "node": "AI Debug Assistant (Gemini)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "AI Debug Assistant (Gemini)": {
      "main": [
        [
          {
            "node": "Code in JavaScript",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send Discord Alert": {
      "main": [
        [
          {
            "node": "Webhook Response",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send Email Alert": {
      "main": [
        [
          {
            "node": "Webhook Response",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Code in JavaScript": {
      "main": [
        [
          {
            "node": "Send Discord Alert",
            "type": "main",
            "index": 0
          },
          {
            "node": "Send Email Alert",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "pinData": {
    "Webhook Error Listener": [
      {
        "headers": {
          "host": "YOUR_N8N_DOMAIN",
          "connection": "keep-alive",
          "cache-control": "max-age=0",
          "sec-ch-ua": "\"Not;A=Brand\";v=\"8\", \"Chromium\";v=\"150\", \"Brave\";v=\"150\"",
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": "\"Windows\"",
          "upgrade-insecure-requests": "1",
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36",
          "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
          "sec-gpc": "1",
          "accept-language": "en-US,en;q=0.8",
          "sec-fetch-site": "none",
          "sec-fetch-mode": "navigate",
          "sec-fetch-user": "?1",
          "sec-fetch-dest": "document",
          "accept-encoding": "gzip, deflate, br, zstd",
          "cookie": "REDACTED_COOKIE_DATA"
        },
        "params": {},
        "query": {},
        "body": {},
        "webhookUrl": "http://YOUR_N8N_DOMAIN/webhook-test/devops-error-monitor",
        "executionMode": "test"
      }
    ],
    "AI Debug Assistant (Gemini)": [
      {
        "candidates": [
          {
            "content": {
              "parts": [
                {
                  "text": "This scenario represents an unidentified application failure where debugging must start by establishing visibility.\n\n---\n\n### Probable Root Causes\n\n1. **Logging & Monitoring System Failure:** Primary culprit. Application logs or monitoring agents are failing before reporting errors.\n2. **Application Startup Failure:** Hard crash occurring before logging routines initialize.\n3. **Underlying Infrastructure Issue:** Host unhealthy or experiencing OOM/network failures."
                }
              ],
              "role": "model"
            },
            "finishReason": "STOP",
            "index": 0
          }
        ],
        "usageMetadata": {
          "promptTokenCount": 52,
          "candidatesTokenCount": 1275,
          "totalTokenCount": 2558,
          "modelVersion": "gemini-2.5-flash",
          "responseId": "REDACTED_RESPONSE_ID"
        }
      }
    ]
  },
  "meta": {
    "templateCredsSetupCompleted": true,
    "instanceId": "REDACTED_INSTANCE_ID"
  }
}

const opsPipeline = {
  "nodes": [
    {
      "parameters": {
        "rule": {
          "interval": [
            {}
          ]
        }
      },
      "id": "c0b95389-be87-454e-8dc3-1e5cfce0084f",
      "name": "Every 5 Minutes",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [
        368,
        432
      ]
    },
    {
      "parameters": {
        "url": "https://YOUR_SUPABASE_PROJECT_ID.supabase.co/rest/v1/content?status=eq.Ready%20to%20Publish&select=*",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpHeaderAuth",
        "options": {}
      },
      "id": "87937278-887b-4a36-87f3-e75fbf38f407",
      "name": "Fetch Ready Content",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        608,
        432
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "loose",
            "version": 2
          },
          "conditions": [
            {
              "id": "e461b00d-2e70-4f44-afb8-ee2785c4a92e",
              "leftValue": "={{ $json.id }}",
              "rightValue": "",
              "operator": {
                "type": "boolean",
                "operation": "notEmpty",
                "singleValue": true
              }
            }
          ],
          "combinator": "and"
        },
        "looseTypeValidation": true,
        "options": {}
      },
      "id": "f159e903-5365-4fd8-9430-2ea33716f325",
      "name": "Has Records",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2.2,
      "position": [
        848,
        432
      ]
    },
    {
      "parameters": {
        "fieldToSplitOut": "=id",
        "include": "allOtherFields",
        "options": {}
      },
      "id": "69ad0efd-807c-4f85-a923-ef92fc96e209",
      "name": "Split Content Items",
      "type": "n8n-nodes-base.splitOut",
      "typeVersion": 1,
      "position": [
        1104,
        416
      ]
    },
    {
      "parameters": {
        "mode": "runOnceForEachItem",
        "jsCode": "// Extract text reliably across direct or LangChain LLM schemas\nlet text = \"\";\n\nif (typeof $json === 'string') {\n  text = $json;\n} else if ($json.content?.parts?.[0]?.text) {\n  text = $json.content.parts[0].text;\n} else if ($json.text) {\n  text = $json.text;\n} else if ($json.output) {\n  text = typeof $json.output === 'object' ? JSON.stringify($json.output) : String($json.output);\n} else {\n  text = JSON.stringify($json);\n}\n\n// Strip markdown standard tags if LLM outputs markdown fences\ntext = text.replace(/```json/gi, '').replace(/```/g, '').trim();\n\n// Safely attempt JSON parsing\nlet parsed = {};\ntry {\n  parsed = JSON.parse(text);\n} catch (e) {\n  parsed = {};\n}\n\n// Retain parent metadata if exists\nconst parentItem = $('Fetch Ready Content').item?.json || {};\nconst id = parentItem.id || $json.id \vert{}\vert{} \"content-123\";\nconst assetUrl = parentItem.asset_url \vert{}\vert{} $json.assetUrl || \"\";\n\nreturn {\n  json: {\n    id: id,\n    assetUrl: assetUrl,\n    linkedin: parsed.linkedin || $json.text,\n    twitter: parsed.twitter \vert{}\vert{} $json.text,\n    facebook: parsed.facebook || $json.text,\n    instagram: parsed.instagram \vert{}\vert{} $json.text\n  }\n};"
      },
      "id": "103ab536-84c0-478c-94e5-a328393cd4bf",
      "name": "Normalize Content",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1600,
        416
      ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://YOUR_WEBHOOK_URL_HERE",
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "name": "URL",
              "value": "={{ $json.assetUrl }}"
            },
            {
              "name": "Twitter",
              "value": "={{ $json.twitter.parseJson().linkedin }}"
            }
          ]
        },
        "options": {}
      },
      "id": "6b1b3eca-4684-4fe0-b219-7227ce259dbf",
      "name": "Publish LinkedIn",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1872,
        160
      ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://YOUR_WEBHOOK_URL_HERE",
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "name": "URL",
              "value": "={{ $json.assetUrl }}"
            },
            {
              "name": "Twitter",
              "value": "={{ $json.twitter.parseJson().twitter }}"
            }
          ]
        },
        "options": {}
      },
      "id": "518eaedc-d786-40c7-b716-795ec8be93ff",
      "name": "Publish X",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1872,
        304
      ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://YOUR_WEBHOOK_URL_HERE",
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "name": "URL",
              "value": "={{ $json.assetUrl }}"
            },
            {
              "name": "Facebok",
              "value": "={{ $json.twitter.parseJson().facebook }}"
            }
          ]
        },
        "options": {}
      },
      "id": "1990ef71-9416-4dba-9ece-92544ee4fc7c",
      "name": "Publish Facebook",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1872,
        448
      ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://YOUR_WEBHOOK_URL_HERE",
        "sendBody": true,
        "bodyParameters": {
          "parameters": [
            {
              "name": "URL",
              "value": "={{ $json.assetUrl }}"
            },
            {
              "name": "Instagram",
              "value": "={{ $json.twitter.parseJson().instagram }}"
            }
          ]
        },
        "options": {}
      },
      "id": "e881b840-5b93-409e-8cf6-3a8740e15f7a",
      "name": "Publish Instagram",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        1872,
        608
      ]
    },
    {
      "parameters": {
        "method": "PATCH",
        "url": "=https://YOUR_WEBHOOK_URL_HERE/{{ $('Normalize Content').item.json.id }}",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "{\"status\":\"Published\"}",
        "options": {}
      },
      "id": "dc328d0a-7c2b-475c-9b44-fb1e9d9db374",
      "name": "Mark Published",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        2160,
        384
      ]
    },
    {
      "parameters": {
        "modelId": {
          "__rl": true,
          "mode": "list",
          "value": "models/gemini-3-flash-preview"
        },
        "messages": {
          "values": [
            {
              "content": "=You are an expert Social Media Manager and Content Strategist. Your task is to take raw content/article data and reframe it into 4 distinct, highly engaging social media posts optimized for specific platforms.\n\n### INPUT CONTENT:\nTitle/Topic: {{ $json.title }}\nAsset URL: {{$json.asset_url }}\n\n\n### PLATFORM SPECIFICATIONS:\n1. LinkedIn: Professional, insightful tone. Break text into scannable 1-2 sentence paragraphs. Include 3-4 industry-relevant hashtags at the bottom.\n2. Twitter (X): Punchy, direct hook under 280 characters. Include 1-2 strong hashtags and a strong call-to-action.\n3. Facebook: Conversational, community-focused tone. Medium length with line breaks and subtle emoji usage.\n4. Instagram: Visual-first caption style. Engaging first-line hook, relatable narrative tone, clean spacing, and a cluster of 5-8 relevant hashtags.\n\n### OUTPUT FORMAT REQUIREMENTS:\nYou MUST output ONLY a valid, raw JSON object. Do NOT wrap it in markdown code fences (no ```json). Do NOT include preamble or explanation text.\n\nThe JSON object must strictly follow this key structure:\n{\n  \"linkedin\": \"Full formatted post string for LinkedIn...\",\n  \"twitter\": \"Full formatted post string for Twitter...\",\n  \"facebook\": \"Full formatted post string for Facebook...\",\n  \"instagram\": \"Full formatted post string for Instagram...\"\n}"
            }
          ]
        },
        "jsonOutput": true,
        "builtInTools": {},
        "options": {}
      },
      "type": "@n8n/n8n-nodes-langchain.googleGemini",
      "typeVersion": 1.2,
      "position": [
        1280,
        416
      ],
      "id": "bbc1a0b9-ea7c-464f-929d-bbcae42db0da",
      "name": "Message a model"
    }
  ],
  "connections": {
    "Every 5 Minutes": {
      "main": [
        [
          {
            "node": "Fetch Ready Content",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Fetch Ready Content": {
      "main": [
        [
          {
            "node": "Has Records",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Has Records": {
      "main": [
        [
          {
            "node": "Split Content Items",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Split Content Items": {
      "main": [
        [
          {
            "node": "Message a model",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Normalize Content": {
      "main": [
        [
          {
            "node": "Publish LinkedIn",
            "type": "main",
            "index": 0
          },
          {
            "node": "Publish X",
            "type": "main",
            "index": 0
          },
          {
            "node": "Publish Facebook",
            "type": "main",
            "index": 0
          },
          {
            "node": "Publish Instagram",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Publish LinkedIn": {
      "main": [
        [
          {
            "node": "Mark Published",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Publish X": {
      "main": [
        [
          {
            "node": "Mark Published",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Publish Facebook": {
      "main": [
        [
          {
            "node": "Mark Published",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Publish Instagram": {
      "main": [
        [
          {
            "node": "Mark Published",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Message a model": {
      "main": [
        [
          {
            "node": "Normalize Content",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}

export {leadQualificationJson, automatedError, opsPipeline}