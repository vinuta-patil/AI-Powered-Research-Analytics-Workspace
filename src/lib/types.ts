// Shared TypeScript types across the entire app

export type DocumentStatus = "queued" | "parsing" | "analyzing" | "done" | "error";

export type AgentRunStatus = "idle" | "running" | "streaming" | "complete" | "error";

export type LayoutBreakpoint = "mobile" | "tablet" | "desktop";

export interface Document {
  id: string;
  name: string;
  size: number;
  status: DocumentStatus;
  progress: number;
  tokenCount?: number;
  kpis?: ExtractedKPIs;
  uploadedAt: string;
  error?: string;
}

export interface ExtractedKPIs {
  revenue?: number;
  eps?: number;
  netIncome?: number;
  operatingMargin?: number;
  guidance?: string;
  sentimentScore?: number;
  period?: string;
  company?: string;
}

export interface AgentRun {
  id: string;
  query: string;
  status: AgentRunStatus;
  toolCalls: ToolCall[];
  result?: string;
  startedAt: string;
}

export interface ToolCall {
  id: string;
  tool: string;
  input: Record<string, unknown>;
  output?: string;
  durationMs?: number;
}
