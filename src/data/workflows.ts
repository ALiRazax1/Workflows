import type { Workflow } from "./types";
import {leadQualificationJson, automatedError, opsPipeline } from "./workflowsblueprint";
/**
 * Mock n8n JSON blueprints. Each is a valid-shaped n8n export object
 * (name, nodes[], connections{}, settings) so that pasting into an empty
 * n8n canvas is faithful to the real import behaviour. Credentials and
 * webhook paths use safe placeholders for prototyping.
 */

// const leadEnrichmentJson = `{
//   "name": "Lead Enrichment & CRM Sync",
//   "nodes": [
//     {
//       "parameters": { "httpMethod": "POST", "path": "lead-captured" },
//       "name": "Webhook Trigger",
//       "type": "n8n-nodes-base.webhook",
//       "typeVersion": 1.1,
//       "position": [240, 300],
//       "webhookId": "1c8f3a6e-9b2d-4f1a-8e7c-2b5d6f0a1c3e"
//     },
//     {
//       "parameters": {
//         "model": "gpt-4o-mini",
//         "messages": {
//           "values": [
//             { "content": "Extract company name, industry and seniority from this lead payload and return JSON.", "role": "system" },
//             { "content": "={{ $json.body }}", "role": "user" }
//           ]
//         },
//         "jsonOutput": true
//       },
//       "name": "OpenAI Enrich",
//       "type": "n8n-nodes-base.openAi",
//       "typeVersion": 1.6,
//       "position": [460, 300]
//     },
//     {
//       "parameters": { "operation": "append", "documentId": "LEADS_DB", "collectionId": "Inbox" },
//       "name": "Notion Create",
//       "type": "n8n-nodes-base.notion",
//       "typeVersion": 2.2,
//       "position": [680, 300]
//     },
//     {
//       "parameters": { "channelId": "C0NEWLEADS", "text": "New qualified lead added to Notion: {{ $json.title }}" },
//       "name": "Slack Notify",
//       "type": "n8n-nodes-base.slack",
//       "typeVersion": 2.2,
//       "position": [900, 300]
//     }
//   ],
//   "connections": {
//     "Webhook Trigger": { "main": [ [ { "node": "OpenAI Enrich", "type": "main", "index": 0 } ] ] },
//     "OpenAI Enrich": { "main": [ [ { "node": "Notion Create", "type": "main", "index": 0 } ] ] },
//     "Notion Create": { "main": [ [ { "node": "Slack Notify", "type": "main", "index": 0 } ] ] }
//   },
//   "settings": { "executionOrder": "v1" }
// }`;

// const aiInvoiceJson = `{
//   "name": "AI Invoice → PDF → Notion Archive",
//   "nodes": [
//     {
//       "parameters": { "pollTimes": { "item": [ { "mode": "everyMinute" } ] }, "label": [ "INVOICE" ] },
//       "name": "Gmail Trigger",
//       "type": "n8n-nodes-base.gmail",
//       "typeVersion": 2.1,
//       "position": [240, 300]
//     },
//     {
//       "parameters": { "operation": "pdfExtract", "options": {} },
//       "name": "PDF Extract",
//       "type": "n8n-nodes-base.extractFromFile",
//       "typeVersion": 1.2,
//       "position": [460, 300]
//     },
//     {
//       "parameters": {
//         "model": "gpt-4o",
//         "messages": {
//           "values": [
//             { "content": "Return JSON with vendor, invoice_number, total, currency, due_date.", "role": "system" },
//             { "content": "={{ $json.text }}", "role": "user" }
//           ]
//         },
//         "jsonOutput": true
//       },
//       "name": "OpenAI Parse",
//       "type": "n8n-nodes-base.openAi",
//       "typeVersion": 1.6,
//       "position": [680, 300]
//     },
//     {
//       "parameters": {
//         "mode": "raw",
//         "jsCode": "const a = $input.all(); return a.filter(i => i.json.total <= 5000);"
//       },
//       "name": "Threshold Gate",
//       "type": "n8n-nodes-base.code",
//       "typeVersion": 2.2,
//       "position": [900, 300]
//     },
//     {
//       "parameters": { "operation": "append", "databaseId": "FINANCE", "collectionId": "Invoices" },
//       "name": "Notion Archive",
//       "type": "n8n-nodes-base.notion",
//       "typeVersion": 2.2,
//       "position": [1120, 300]
//     }
//   ],
//   "connections": {
//     "Gmail Trigger": { "main": [ [ { "node": "PDF Extract", "type": "main", "index": 0 } ] ] },
//     "PDF Extract": { "main": [ [ { "node": "OpenAI Parse", "type": "main", "index": 0 } ] ] },
//     "OpenAI Parse": { "main": [ [ { "node": "Threshold Gate", "type": "main", "index": 0 } ] ] },
//     "Threshold Gate": { "main": [ [ { "node": "Notion Archive", "type": "main", "index": 0 } ] ] }
//   },
//   "settings": { "executionOrder": "v1" }
// }`;

// const incidentJson = `{
//   "name": "Pager → AI Triage → GitHub Issue",
//   "nodes": [
//     {
//       "parameters": { "httpMethod": "POST", "path": "incident" },
//       "name": "Webhook Trigger",
//       "type": "n8n-nodes-base.webhook",
//       "typeVersion": 1.1,
//       "position": [240, 300],
//       "webhookId": "9a2b1c3d-7e4f-4a0b-9c2d-1e3f4a5b6c7d"
//     },
//     {
//       "parameters": {
//         "model": "claude-3-5-sonnet",
//         "messages": {
//           "values": [
//             { "content": "Classify severity (P1/P2/P3), suggest owner team, draft a one-paragraph incident summary.", "role": "system" },
//             { "content": "={{ $json.body }}", "role": "user" }
//           ]
//         },
//         "jsonOutput": true
//       },
//       "name": "Claude Triage",
//       "type": "n8n-nodes-base.openAi",
//       "typeVersion": 1.6,
//       "position": [460, 300]
//     },
//     {
//       "parameters": {
//         "mode": "runOnceForAllItems",
//         "jsCode": "const s = $input.first().json.severity; if (s === 'P1') return $input.all(); return [];"
//       },
//       "name": "P1 Branch",
//       "type": "n8n-nodes-base.code",
//       "typeVersion": 2.2,
//       "position": [680, 300]
//     },
//     {
//       "parameters": { "resource": "issue", "repository": "platform/incidents", "operation": "create" },
//       "name": "GitHub Issue",
//       "type": "n8n-nodes-base.github",
//       "typeVersion": 4.3,
//       "position": [900, 300]
//     },
//     {
//       "parameters": { "channelId": "C0INCIDENTS", "text": ":rotating_light: P1 incident — {{ $json.title }}\\nOwner: {{ $json.owner }}" },
//       "name": "Slack War Room",
//       "type": "n8n-nodes-base.slack",
//       "typeVersion": 2.2,
//       "position": [1120, 300]
//     }
//   ],
//   "connections": {
//     "Webhook Trigger": { "main": [ [ { "node": "Claude Triage", "type": "main", "index": 0 } ] ] },
//     "Claude Triage": { "main": [ [ { "node": "P1 Branch", "type": "main", "index": 0 } ] ] },
//     "P1 Branch": { "main": [ [ { "node": "GitHub Issue", "type": "main", "index": 0 } ] ] },
//     "GitHub Issue": { "main": [ [ { "node": "Slack War Room", "type": "main", "index": 0 } ] ] }
//   },
//   "settings": { "executionOrder": "v1" }
// }`;

// export const WORKFLOWS: Workflow[] = [
//  {
//   "id": "lead-qualification-and-crm-routing",
//   "title": "Lead Qualification and CRM Routing",
//   "tagline": "Webhook lead form → AI company analysis → high-value branching into Slack alert + tiered HubSpot routing",
//   "description": "When a new lead form is submitted, an AI model analyzes the company website and estimates business size and fit, scoring each lead from 0-100. High-value leads (Enterprise or score 80+) trigger an instant Slack alert to the sales team before being added to HubSpot, while standard leads are quietly logged as contacts — so reps spend their attention on the deals worth chasing instead of manually screening every inbound form.",
//   "integrations": ["openai", "slack", "hubspot"],
//   "nodes": ["webhook", "httpRequest", "code", "if", "slack", "hubspot"],
//   "specs": {
//     "integrations": [
//       { "label": "Trigger", "value": "Webhook — POST endpoint, fires instantly on form submission" },
//       { "label": "AI", "value": "OpenAI GPT-5 (Responses API) — returns structured JSON: company, businessSize, score, summary" },
//       { "label": "Storage", "value": "HubSpot — creates a contact record on every lead, tagged with company from AI analysis" },
//       { "label": "Notify", "value": "Slack — posts to a premium-sales channel only for high-value leads" }
//     ],
//     "logic": [
//       { "label": "Trigger", "value": "Webhook, event-driven (not polling) — responds immediately on receipt" },
//       { "label": "Transform", "value": "Code node parses the AI's JSON text response into structured fields for downstream use" },
//       { "label": "Branching", "value": "If node splits on score ≥80 OR businessSize = Enterprise: high-value path gets Slack alert + HubSpot contact; standard path goes straight to a separate HubSpot contact creation" },
//       { "label": "Throughput", "value": "Not specified — depends on inbound lead form volume; no batching, processes one lead per execution" }
//     ],
//     "errors": [
//       { "label": "Malformed AI output", "value": "Code node calls JSON.parse() directly on the model's text response with no try/catch — a non-JSON or malformed reply will throw and halt the execution" },
//       { "label": "HTTP request failure (OpenAI)", "value": "Not handled — no retry, timeout config, or fallback branch on the Analyze Company node" },
//       { "label": "Slack/HubSpot write failures", "value": "Not handled — no error output or continueOnFail configured on Notify Premium Slack or either HubSpot node, so a failed API call stops the workflow" },
//       { "label": "Duplicate contacts", "value": "No dedup/lookup step before contact creation — resubmitting the same lead would create duplicate HubSpot contacts" }
//     ]
//   },
//   json: JSON.stringify(leadQualificationJson, null, 2)
// },
//   {
//   "id": "devops-system-pipeline-automated-error-and-uptime-monitor",
//   "title": "DevOps / System Pipeline - Automated Error & Uptime Monitor",
//   "tagline": "Error webhook → stack trace parsing → AI root-cause analysis → simultaneous Discord + email alerts",
//   "description": "When an application throws a production error, this pipeline captures the stack trace, sends it to an AI debugging assistant for probable root causes and fixes, then instantly pushes a formatted alert to both Discord and the on-call team's inbox. It turns raw, unreadable stack traces into an actionable triage message the moment something breaks, cutting the time between a crash and a first debugging lead.",
//   "integrations": ["openai", "discord", "email"],
//   "nodes": ["webhook", "code", "httpRequest", "set", "respondToWebhook", "emailSend"],
//   "specs": {
//     "integrations": [
//       { "label": "Trigger", "value": "Webhook — POST endpoint receiving error payloads from monitored applications" },
//       { "label": "AI", "value": "OpenAI GPT-5 (Responses API) — freeform text analysis of stack trace, returns root causes and fix suggestions" },
//       { "label": "Notify", "value": "Discord webhook — posts formatted markdown alert to a channel" },
//       { "label": "Notify", "value": "Email (HTML) — sends the same alert to a devops distribution address" }
//     ],
//     "logic": [
//       { "label": "Trigger", "value": "Webhook, event-driven — fires as soon as an error is POSTed, no polling" },
//       { "label": "Transform", "value": "Code node extracts application, environment, severity, host, and error title/stack frames via regex/string parsing before the AI call; a Set node then assembles the final alert text from both the parsed fields and the AI's raw text output" },
//       { "label": "Branching", "value": "No conditional branching — single linear path that fans out into two parallel notification channels (Discord and email) after the alert is built, then rejoins at the webhook response" },
//       { "label": "Throughput", "value": "Not specified — one execution per incoming error webhook, no batching or rate limiting" }
//     ],
//     "errors": [
//       { "label": "Malformed/missing error payload", "value": "Code node uses fallback defaults (e.g. 'Unknown Application', 'Unknown Host') for missing fields, so it won't crash on sparse input, but no validation exists for completely malformed JSON" },
//       { "label": "AI request failure", "value": "Not handled — no retry, timeout, or fallback branch on the AI Debug Assistant node; a failed OpenAI call would halt the workflow before any alert is sent" },
//       { "label": "Hardcoded credentials", "value": "Authorization header and Discord webhook URL are hardcoded as placeholder values in the node parameters rather than using n8n credential objects — a real deployment would need these externalized, and there's no indication that's been done" },
//       { "label": "Discord/email delivery failure", "value": "Not handled — no continueOnFail or error branch on either notification node; both must succeed to reach Webhook Response, so a failure on one silently blocks the webhook's success reply" }
//     ]
//   },
//   json: JSON.stringify(automatedError, null, 2)
// },
// {
//   "id": "content-ops-pipeline-dynamic-multi-channel-publisher",
//   "title": "Content Ops Pipeline - Dynamic Multi-Channel Publisher",
//   "tagline": "Scheduled Supabase poll → AI-generated platform copy → simultaneous publish to LinkedIn, X, Facebook, and Instagram",
//   "description": "Every five minutes, this workflow checks a content database for posts marked ready to publish, then uses AI to rewrite each one into platform-tailored copy for LinkedIn, X, Facebook, and Instagram. All four versions publish simultaneously and the source record is marked as published, turning a single draft into a coordinated multi-channel release without a content manager touching four different apps.",
//   "integrations": ["supabase", "openai", "linkedin", "x", "facebook", "instagram"],
//   "nodes": ["scheduleTrigger", "httpRequest", "if", "splitOut", "openAi", "code"],
//   "specs": {
//     "integrations": [
//       { "label": "Trigger", "value": "Schedule Trigger — polls every 5 minutes" },
//       { "label": "AI", "value": "OpenAI GPT-4.1 (LangChain node), structured JSON output — rewrites one source post into linkedin/twitter/facebook/instagram variants" },
//       { "label": "Storage", "value": "Supabase — reads records with status 'Ready to Publish', then PATCHes each back to 'Published' after posting" },
//       { "label": "Notify", "value": "Four outbound webhooks (LinkedIn, X, Facebook, Instagram) — each posts platform-specific text + asset URL" }
//     ],
//     "logic": [
//       { "label": "Trigger", "value": "Polling trigger on a fixed 5-minute interval, not event-driven" },
//       { "label": "Transform", "value": "AI node returns structured JSON with one field per platform; a Code node then normalizes each item into a flat object with id, asset URL, and the four copy variants" },
//       { "label": "Branching", "value": "If node gates the whole run on whether any records were fetched (empty branch does nothing); after copy generation, a single normalized item fans out into four parallel publish calls that all converge on one Mark Published step" },
//       { "label": "Throughput", "value": "Items are split out individually via Split Content Items, so each ready record is processed and published as its own item per 5-minute cycle — volume per cycle depends on how many records are 'Ready to Publish'" }
//     ],
//     "errors": [
//       { "label": "Malformed/empty AI output", "value": "Code node accesses $json.linkedin/twitter/facebook/instagram directly with no null checks or try/catch — a missing key or unexpected AI response shape would pass through as undefined rather than failing loudly, and a non-JSON response isn't guarded against beyond the node's jsonOutput flag" },
//       { "label": "Individual publish failures", "value": "Not handled — no continueOnFail or per-platform error branch; Mark Published only requires the corresponding platform's HTTP call to succeed on its own branch, but a failed publish to one platform doesn't stop or flag the others, so partial publishing failures could go unnoticed" },
//       { "label": "Supabase read/write failure", "value": "Not handled — no retry or fallback on Fetch Ready Content or Mark Published; a failed PATCH means a successfully published item could remain marked 'Ready to Publish' and get re-published on the next 5-minute cycle" },
//       { "label": "Hardcoded webhook URLs", "value": "All four platform endpoints and the Supabase URL are placeholder strings in the node parameters rather than credentials or environment variables — no indication these are externalized for a real deployment" }
//     ]
//   },
//   json: JSON.stringify(opsPipeline, null, 2)
// }
// ];
 export const WORKFLOWS: Workflow[] = [
  {
    "id": "lead-qualification-and-crm-routing",
    "title": "Lead Qualification and CRM Routing",
    "tagline": "Webhook lead form → AI company analysis → high-value branching into Slack alert + tiered HubSpot routing",
    "description": "When a new lead form is submitted, an AI model analyzes the company website and estimates business size and fit, scoring each lead from 0-100. High-value leads (Enterprise or score 80+) trigger an instant Slack alert to the sales team before being added to HubSpot, while standard leads are quietly logged as contacts — so reps spend their attention on the deals worth chasing instead of manually screening every inbound form.",
    "integrations": ["gemini", "slack", "hubspot"],
    "nodes": ["webhook", "httpRequest", "code", "if", "slack", "hubspot"],
    "specs": {
      "integrations": [
        { "label": "Trigger", "value": "Webhook — POST endpoint, fires instantly on form submission" },
        { "label": "AI", "value": "Gemini (Responses API) — returns structured JSON: company, businessSize, score, summary" },
        { "label": "Storage", "value": "HubSpot — creates a contact record on every lead, tagged with company from AI analysis" },
        { "label": "Notify", "value": "Slack — posts to a premium-sales channel only for high-value leads" }
      ],
      "logic": [
        { "label": "Trigger", "value": "Webhook, event-driven (not polling) — responds immediately on receipt" },
        { "label": "Transform", "value": "Code node parses the AI's JSON text response into structured fields for downstream use" },
        { "label": "Branching", "value": "If node splits on score ≥80 OR businessSize = Enterprise: high-value path gets Slack alert + HubSpot contact; standard path goes straight to a separate HubSpot contact creation" },
        { "label": "Throughput", "value": "Not specified — depends on inbound lead form volume; no batching, processes one lead per execution" }
      ],
      "errors": [
        { "label": "Malformed AI output", "value": "Code node calls JSON.parse() directly on the model's text response with no try/catch — a non-JSON or malformed reply will throw and halt the execution" },
        { "label": "HTTP request failure (Gemini)", "value": "Not handled — no retry, timeout config, or fallback branch on the Analyze Company node" },
        { "label": "Slack/HubSpot write failures", "value": "Not handled — no error output or continueOnFail configured on Notify Premium Slack or either HubSpot node, so a failed API call stops the workflow" },
        { "label": "Duplicate contacts", "value": "No dedup/lookup step before contact creation — resubmitting the same lead would create duplicate HubSpot contacts" }
      ]
    },
    "json": JSON.stringify(leadQualificationJson, null, 2)
  },
  {
    "id": "devops-system-pipeline-automated-error-and-uptime-monitor",
    "title": "DevOps / System Pipeline - Automated Error & Uptime Monitor",
    "tagline": "Error webhook → stack trace parsing → AI root-cause analysis → simultaneous Discord + email alerts",
    "description": "When an application throws a production error, this pipeline captures the stack trace, sends it to an AI debugging assistant for probable root causes and fixes, then instantly pushes a formatted alert to both Discord and the on-call team's inbox. It turns raw, unreadable stack traces into an actionable triage message the moment something breaks, cutting the time between a crash and a first debugging lead.",
    "integrations": ["gemini", "discord", "email"],
    "nodes": ["webhook", "code", "httpRequest", "set", "respondToWebhook", "emailSend"],
    "specs": {
      "integrations": [
        { "label": "Trigger", "value": "Webhook — POST endpoint receiving error payloads from monitored applications" },
        { "label": "AI", "value": "Gemini (Responses API) — freeform text analysis of stack trace, returns root causes and fix suggestions" },
        { "label": "Notify", "value": "Discord webhook — posts formatted markdown alert to a channel" },
        { "label": "Notify", "value": "Email (HTML) — sends the same alert to a devops distribution address" }
      ],
      "logic": [
        { "label": "Trigger", "value": "Webhook, event-driven — fires as soon as an error is POSTed, no polling" },
        { "label": "Transform", "value": "Code node extracts application, environment, severity, host, and error title/stack frames via regex/string parsing before the AI call; a Set node then assembles the final alert text from both the parsed fields and the AI's raw text output" },
        { "label": "Branching", "value": "No conditional branching — single linear path that fans out into two parallel notification channels (Discord and email) after the alert is built, then rejoins at the webhook response" },
        { "label": "Throughput", "value": "Not specified — one execution per incoming error webhook, no batching or rate limiting" }
      ],
      "errors": [
        { "label": "Malformed/missing error payload", "value": "Code node uses fallback defaults (e.g. 'Unknown Application', 'Unknown Host') for missing fields, so it won't crash on sparse input, but no validation exists for completely malformed JSON" },
        { "label": "AI request failure", "value": "Not handled — no retry, timeout, or fallback branch on the AI Debug Assistant node; a failed Gemini call would halt the workflow before any alert is sent" },
        { "label": "Hardcoded credentials", "value": "Authorization header and Discord webhook URL are hardcoded as placeholder values in the node parameters rather than using n8n credential objects — a real deployment would need these externalized, and there's no indication that's been done" },
        { "label": "Discord/email delivery failure", "value": "Not handled — no continueOnFail or error branch on either notification node; both must succeed to reach Webhook Response, so a failure on one silently blocks the webhook's success reply" }
      ]
    },
    "json": JSON.stringify(automatedError, null, 2)
  },
  {
    "id": "content-ops-pipeline-dynamic-multi-channel-publisher",
    "title": "Content Ops Pipeline - Dynamic Multi-Channel Publisher",
    "tagline": "Scheduled Supabase poll → AI-generated platform copy → simultaneous publish to LinkedIn, X, Facebook, and Instagram",
    "description": "Every five minutes, this workflow checks a content database for posts marked ready to publish, then uses AI to rewrite each one into platform-tailored copy for LinkedIn, X, Facebook, and Instagram. All four versions publish simultaneously and the source record is marked as published, turning a single draft into a coordinated multi-channel release without a content manager touching four different apps.",
    "integrations": ["supabase", "gemini", "linkedin", "x", "facebook", "instagram"],
    "nodes": ["scheduleTrigger", "httpRequest", "if", "splitOut", "gemini", "code"],
    "specs": {
      "integrations": [
        { "label": "Trigger", "value": "Schedule Trigger — polls every 5 minutes" },
        { "label": "AI", "value": "Gemini (LangChain node), structured JSON output — rewrites one source post into linkedin/twitter/facebook/instagram variants" },
        { "label": "Storage", "value": "Supabase — reads records with status 'Ready to Publish', then PATCHes each back to 'Published' after posting" },
        { "label": "Notify", "value": "Four outbound webhooks (LinkedIn, X, Facebook, Instagram) — each posts platform-specific text + asset URL" }
      ],
      "logic": [
        { "label": "Trigger", "value": "Polling trigger on a fixed 5-minute interval, not event-driven" },
        { "label": "Transform", "value": "AI node returns structured JSON with one field per platform; a Code node then normalizes each item into a flat object with id, asset URL, and the four copy variants" },
        { "label": "Branching", "value": "If node gates the whole run on whether any records were fetched (empty branch does nothing); after copy generation, a single normalized item fans out into four parallel publish calls that all converge on one Mark Published step" },
        { "label": "Throughput", "value": "Items are split out individually via Split Content Items, so each ready record is processed and published as its own item per 5-minute cycle — volume per cycle depends on how many records are 'Ready to Publish'" }
      ],
      "errors": [
        { "label": "Malformed/empty AI output", "value": "Code node accesses $json.linkedin/twitter/facebook/instagram directly with no null checks or try/catch — a missing key or unexpected AI response shape would pass through as undefined rather than failing loudly, and a non-JSON response isn't guarded against beyond the node's jsonOutput flag" },
        { "label": "Individual publish failures", "value": "Not handled — no continueOnFail or per-platform error branch; Mark Published only requires the corresponding platform's HTTP call to succeed on its own branch, but a failed publish to one platform doesn't stop or flag the others, so partial publishing failures could go unnoticed" },
        { "label": "Supabase read/write failure", "value": "Not handled — no retry or fallback on Fetch Ready Content or Mark Published; a failed PATCH means a successfully published item could remain marked 'Ready to Publish' and get re-published on the next 5-minute cycle" },
        { "label": "Hardcoded webhook URLs", "value": "All four platform endpoints and the Supabase URL are placeholder strings in the node parameters rather than credentials or environment variables — no indication these are externalized for a real deployment" }
      ]
    },
    "json": JSON.stringify(opsPipeline, null, 2)
  }
]