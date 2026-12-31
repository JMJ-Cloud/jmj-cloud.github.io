// contactPrompt.ts
// Picks the contact prompt shown at the end of an article or case study from its topics.
export interface Prompt {
  heading: string;
  text: string;
  service?: { href: string; label: string };
}

const APEX_ASSISTANT: Prompt = {
  heading: 'Have an APEX app your users keep asking questions about?',
  text: 'Tell us what they ask for, and we will show you what an AI assistant inside the app could answer.',
  service: { href: '/ai-for-oracle/apex-ai-assistant/', label: 'AI assistants for APEX' },
};

const CLAUDE_CODE: Prompt = {
  heading: 'Want your Oracle team working this way?',
  text: 'Tell us how your EBS or APEX code is managed today, and we will suggest a first project to set up with Claude Code.',
  service: { href: '/ai-for-oracle/claude-code-for-oracle/', label: 'Claude Code for Oracle teams' },
};

const DATA_CLEANUP: Prompt = {
  heading: 'Have Oracle data nobody has time to fix?',
  text: 'Tell us which records or documents are the problem, and we will suggest how to check them and who should approve the changes.',
  service: { href: '/ai-for-oracle/oracle-data-cleanup/', label: 'Oracle data cleanup' },
};

const MCP: Prompt = {
  heading: 'Thinking about connecting AI to your ERP?',
  text: 'Tell us which questions you want answered, and we will help you decide what the AI should and should not be able to reach.',
  service: { href: '/ai-for-oracle/mcp-for-oracle-ebs/', label: 'Secure AI access to EBS' },
};

const GENERAL: Prompt = {
  heading: 'Working on something similar?',
  text: 'Tell us about your Oracle project. A senior engineer replies within one business day.',
};

// First match wins, so the most specific topics come first.
const RULES: { topics: string[]; prompt: Prompt }[] = [
  { topics: ['APEX AI Agents'], prompt: APEX_ASSISTANT },
  { topics: ['MCP'], prompt: MCP },
  { topics: ['Data Conversion', 'Data Parser', 'Azure Content Understanding API'], prompt: DATA_CLEANUP },
  { topics: ['Claude Code', 'AI-Assisted Development'], prompt: CLAUDE_CODE },
  { topics: ['APEX', 'Oracle APEX'], prompt: APEX_ASSISTANT },
];

export function getContactPrompt(topics: string[]): Prompt {
  return RULES.find((rule) => rule.topics.some((topic) => topics.includes(topic)))?.prompt ?? GENERAL;
}
