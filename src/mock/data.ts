import type { ProcessedLog, RawLog } from "../types/BaseTypes";

export const rawLogs: RawLog[] = [
  {
    source: "Slack",
    merchant: "Zoop",
    snippet: "Decidimos cambiar el lenguaje a Java.",
    date: "2025-03-01",
    country: "CO",
  },
];

export const processedLogs: ProcessedLog[] = [
  {
    merchant: "Zoop",
    projectName: "Zoop CO",
    phase: "INTEGRATION",
    technical: "Cambio de lenguaje a Java",
    risk: "Retraso de 1 semana",
  },
];
