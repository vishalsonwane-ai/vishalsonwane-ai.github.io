/**
 * Kanverse Agent Studio, module by module. "does" describes the product and uses only what Kanverse says in public.
 * "mine" is my own work, from the resume. Keep the two apart.
 */
export type Module = { id: string; name: string; does: string; mine: string; value: string; label: string; tools: string[] };

export const platform = {
  name: "Kanverse Agent Studio",
  link: "https://www.kanverse.ai/ai-agent-studio-build-enterprise-ai-agents-finance-operations",
};

export const modules: Module[] = [
  {
    id: "workflows",
    name: "Workflow canvas",
    does: "Customers draw how an agent works: AI steps, data, decisions and calls to business systems. A schedule, an email or an API call can start it.",
    mine: "Features across the whole path: Next.js screens, Node.js APIs, the workflow engine and the Python agent service.",
    value: "60+",
    label: "kinds of workflow step on the platform",
    tools: ["Next.js", "Node.js", "Python"],
  },
  {
    id: "builder",
    name: "Build with AI",
    does: "People describe the agent they need in chat, and the platform makes a working one.",
    mine: "Conversation management, cloud storage, usage limits and a cost dashboard.",
    value: "chat",
    label: "in, working agent out",
    tools: ["Next.js", "Node.js"],
  },
  {
    id: "mcp",
    name: "Tools and MCP",
    does: "Agents act in systems such as SAP, Oracle and Salesforce through tools and MCP servers.",
    mine: "A direct calling mode that sends exact values to the business system, so the LLM cannot change them.",
    value: "3-5x",
    label: "faster, for the 26 steps I moved to it",
    tools: ["MCP", "Tool calling"],
  },
  {
    id: "knowledge",
    name: "Knowledge",
    does: "Agents answer from a company’s own documents.",
    mine: "Redesigned the search: page-based, semantic or recursive splitting, chosen per upload, and exact filters, so only the chosen documents are searched.",
    value: "3",
    label: "ways to split a document",
    tools: ["RAG", "Qdrant"],
  },
  {
    id: "llm",
    name: "LLM services",
    does: "Workflow steps, chat and search all need a model, and every call should be easy to trace.",
    mine: "Shared services in Python and Node.js that replaced scattered calls and log each request’s time, tokens and errors.",
    value: "13",
    label: "types of step moved to shared services",
    tools: ["Python", "Node.js"],
  },
  {
    id: "billing",
    name: "Usage and billing",
    does: "AI costs money on every request, so the platform must know who used what, and stop at a limit.",
    mine: "Token tracking, a limit check before each request, and cost by customer and model.",
    value: "3",
    label: "areas covered: chat, workflows, search",
    tools: ["Python", "Node.js", "Next.js"],
  },
];

/** The small drawing in the first card. */
export const flow = [
  { name: "Trigger", hint: "schedule, email, API" },
  { name: "AI step", hint: "read, sort, check" },
  { name: "MCP tool", hint: "act in SAP, NetSuite" },
  { name: "Ask a person", hint: "approve or stop" },
  { name: "Reply", hint: "Teams, Slack, WhatsApp" },
];
