export type Source = "Slack" | "Correo" | "Call";
export type Phase = "SALES" | "INTEGRATION" | "LIVE" | "SUPPORT";

export interface RawLog {
  source: Source;
  merchant: string;
  snippet: string;
  date: string;
  country: string;
}

export interface ProcessedLog {
  merchant: string;
  projectName: string;
  phase: Phase;
  payments?: string;
  risk?: string;
  legal?: string;
  technical?: string;
  commercial?: string;
}
