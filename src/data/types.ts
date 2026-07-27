import type { LucideIcon } from "lucide-react";
import {
  Webhook,
  Bot,
  Brain,
  BookText,
  Slack,
  FileText,
  Database,
  Mail,
  MessageSquare,
  Github,
  Zap,
  Code,
  ShieldQuestion,
  MailIcon,
  MailCheckIcon,
  CalendarDays,
  Facebook,
  Instagram,
  Linkedin,
  Send,
  Settings2,
  Twitter,
  Workflow,
} from "lucide-react";

export type IntegrationId =
  | "webhook"
  | "gemini"
  | "notion"
  | "slack"
  | "gmail"
  | "sheets"
  | "github"
  | "pdf"
  | "claude"
  | "openrouter"
  | "postgres"
  | "formatter"
  | "hubspot"
  | "httpRequest"
  | "code"
  | "if"
  | "discord"
  | "email"
  | "set"
  | "respondToWebhook"
  | "emailSend"
  | "supabase"
  | "linkedin"
  | "facebook"
  | "x"
  | "instagram"
  | "scheduleTrigger"
  | "splitOut";

export interface Integration {
  id: IntegrationId;
  label: string;
  icon: LucideIcon;
  accent: string;
}

export const INTEGRATIONS: Record<IntegrationId, Integration> = {
  webhook: { id: "webhook", label: "Webhook", icon: Webhook, accent: "indigo" },
  gemini: { id: "gemini", label: "Gemini", icon: Bot, accent: "fuchsia" },
  claude: { id: "claude", label: "Claude", icon: Brain, accent: "amber" },
  openrouter: {
    id: "openrouter",
    label: "OpenRouter",
    icon: Zap,
    accent: "violet",
  },
  notion: { id: "notion", label: "Notion", icon: BookText, accent: "slate" },
  slack: { id: "slack", label: "Slack", icon: Slack, accent: "rose" },
  gmail: { id: "gmail", label: "Gmail", icon: Mail, accent: "red" },
  sheets: {
    id: "sheets",
    label: "Google Sheets",
    icon: Database,
    accent: "green",
  },
  github: { id: "github", label: "GitHub", icon: Github, accent: "blue" },
  pdf: { id: "pdf", label: "PDF Parser", icon: FileText, accent: "orange" },
  postgres: {
    id: "postgres",
    label: "Postgres",
    icon: Database,
    accent: "cyan",
  },
  formatter: {
    id: "formatter",
    label: "Formatter",
    icon: MessageSquare,
    accent: "sky",
  },
  hubspot: { id: "hubspot", label: "HubSpot", icon: Webhook, accent: "teal" },
  if: { id: "if", label: "If", icon: ShieldQuestion, accent: "lime" },
  httpRequest: { id: "httpRequest", label: "HTTP Request", icon: Webhook, accent: "pink" },
  code: { id: "code", label: "Code", icon: Code, accent: "purple" },
  set: { id: "set", label: "Set", icon: Settings2, accent: "yellow" },
  respondToWebhook: {
    id: "respondToWebhook",
    label: "Respond to Webhook",
    icon: Webhook,
    accent: "gray",
  },
  discord: { id: "discord", label: "Discord", icon: MessageSquare, accent: "zinc" },
  emailSend: { id: "emailSend", label: "Send Email", icon: Send, accent: "stone" },
  email: { id: "email", label: "Email", icon: MailIcon, accent: "coral" },
  supabase: { id: "supabase", label: "Supabase", icon: Database, accent: "mint" },
  linkedin: { id: "linkedin", label: "LinkedIn", icon: Linkedin, accent: "sunset" },
  facebook: { id: "facebook", label: "Facebook", icon: Facebook, accent: "gold" },
  x: { id: "x", label: "X", icon: Twitter, accent: "orchid" },
  instagram: { id: "instagram", label: "Instagram", icon: Instagram, accent: "aqua" },
  scheduleTrigger: {
    id: "scheduleTrigger",
    label: "Schedule Trigger",
    icon: CalendarDays,
    accent: "peach",
  },
  splitOut: { id: "splitOut", label: "Split Out", icon: Workflow, accent: "emerald" },
};

export interface SpecRow {
  label: string;
  value: string;
}

export interface Workflow {
  id: string;
  title: string;
  tagline: string;
  description: string;
  integrations: IntegrationId[];
  /** Order matters: left → right flow on the canvas preview. */
  nodes: IntegrationId[];
  specs: {
    integrations: SpecRow[];
    logic: SpecRow[];
    errors: SpecRow[];
  };
  json: string;
}
