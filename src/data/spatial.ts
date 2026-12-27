export type SpatialGroup = "ai" | "backend" | "automation";

export const spatialGroups: Record<SpatialGroup, { label: string; color: string }> = {
  ai: { label: "AI & LLM", color: "#70B5F9" },
  backend: { label: "Backend & Data", color: "#4E9BE8" },
  automation: { label: "Automation & Ops", color: "#A6D4FF" },
};

export type SpatialNode = {
  id: string;
  label: string;
  group: SpatialGroup;
};

export const spatialNodes: SpatialNode[] = [
  { id: "agents", label: "AI Agents", group: "ai" },
  { id: "rag", label: "RAG", group: "ai" },
  { id: "llm", label: "LLMs", group: "ai" },
  { id: "python", label: "Python", group: "backend" },
  { id: "dotnet", label: "ASP.NET Core", group: "backend" },
  { id: "postgres", label: "PostgreSQL", group: "backend" },
  { id: "vector", label: "Vector DB", group: "backend" },
  { id: "n8n", label: "n8n", group: "automation" },
  { id: "telegram", label: "Telegram", group: "automation" },
  { id: "ocr", label: "OCR", group: "automation" },
  { id: "docker", label: "Docker", group: "automation" },
];

export const spatialLinks: [string, string][] = [
  ["agents", "llm"],
  ["agents", "rag"],
  ["agents", "n8n"],
  ["agents", "telegram"],
  ["rag", "llm"],
  ["rag", "vector"],
  ["n8n", "telegram"],
  ["n8n", "ocr"],
  ["ocr", "python"],
  ["python", "dotnet"],
  ["dotnet", "postgres"],
  ["postgres", "vector"],
  ["python", "docker"],
  ["docker", "dotnet"],
];
