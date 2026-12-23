// Edit this file to change what shows up on the site. Empty links are hidden.
export const site = {
  name: 'Jatin Chuglani',
  first: 'Jatin',
  last: 'Chuglani',
  role: 'Senior AI product manager at Salesforce, 13+ years of experience. Analytics and agents.',
  frame: 'Making governed analytics something agents can use: semantic models, MCP and agent tools across CRM Analytics and Tableau Next.',
  description:
    'Senior AI product manager with 13+ years of experience, focused on analytics. Hands-on with agents, harnesses and MCP. Public AI builds.',
  url: 'https://jatinchuglani.github.io',
  // Used for structured data and llms.txt, not shown on the page.
  jobTitle: 'Senior AI Product Manager',
  employer: { name: 'Salesforce', url: 'https://www.salesforce.com' },
  topics: ['AI agents', 'Agent evals and testing', 'Model Context Protocol (MCP)', 'CRM Analytics', 'Analytics', 'Product management'],
  // Search Console verification token (the part after "google-site-verification="). Empty hides the tag.
  googleVerification: 'UTQPBXsgSesNJsZ_2hsAGY-QSzWQj0Jy86oJ08zslog',
  ogAlt: 'Jatin Chuglani, senior AI product manager at Salesforce',
  links: {
    github: 'https://github.com/jatinchuglani',
    linkedin: 'https://www.linkedin.com/in/jatin-chuglani/',
    medium: 'https://medium.com/jatin-chuglani',
    email: 'chuglani.jatin@gmail.com',
  },
};

export const builds = [
  {
    name: 'claude-skills',
    what: 'Reusable skills for Claude Code: deck builder, UI prototype builder, Office files, LLM wiki pattern.',
    meta: 'Claude Code, Markdown',
    href: 'https://github.com/jatinchuglani/claude-skills',
  },
  {
    name: 'slack-cowork',
    what: 'Run and monitor Claude Code sessions from Slack DMs.',
    meta: 'Bun, Slack Socket Mode',
    href: 'https://github.com/jatinchuglani/slack-cowork',
  },
];

export const hobbies = [
  {
    name: 'shortcut-deck',
    what: 'Turn a phone into a Mac controller over Wi-Fi. No app, no dependencies.',
    meta: 'Python, PWA',
    href: 'https://github.com/jatinchuglani/shortcut-deck',
  },
  {
    name: 'exercise-timer',
    what: 'Interval timer in the browser with color-coded phases.',
    meta: 'HTML, JavaScript',
    href: 'https://github.com/jatinchuglani/exercise-timer',
  },
];

export const stack = [
  {
    name: 'Agents',
    line: 'Shipped the CRM Analytics subagent. Parallel subagents for research and review.',
    docs: {
      label: 'CRM Analytics subagent setup docs',
      summary: 'Public Salesforce documentation for setting up the CRM Analytics subagent.',
      href: 'https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_setup.htm&type=5',
    },
  },
  { name: 'Harnesses', line: 'Claude Code setups: skills, hooks, memory, scheduled jobs.' },
  {
    name: 'MCP',
    line: 'Shipped the CRM Analytics MCP server. Others wired to Slack, Drive and GitHub.',
    docs: {
      label: 'CRM Analytics MCP docs',
      summary: 'Public Salesforce documentation for the CRM Analytics MCP server.',
      href: 'https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_overview.htm&type=5',
    },
  },
];

// Text version of the test pipeline, used in llms.txt. The diagram itself is components/TestDiagram.astro.
export const pipeline = [
  { step: 'Ask', line: 'One prompt, fresh session, filters set and recorded.' },
  {
    step: 'Run it three ways',
    lanes: [
      { name: 'Agent panel', line: 'What the user sees. Charts exported from the canvas.' },
      { name: 'CLI', line: 'Raw payload: chart type, rows, answer.' },
      { name: 'SQL', line: 'Ground truth from the same dataset.' },
    ],
  },
  { step: 'Compare and score', line: 'Numbers, chart and filters must match. Pass, partial or fail, severity S1 to S3.' },
  { step: 'Log and rerun', line: 'One tracker row per case. Rerun after each patch.' },
];

export const testing = [
  {
    name: 'Eval matrix',
    line: '71 cases in 8 areas. Must-pass cases block a release.',
    tags: ['Correctness', 'Filter context', 'Charts', 'Honest "can\'t answer"', 'Row-level security', 'Speed', 'Follow-ups', 'Surfaces'],
  },
  {
    name: 'Break-it rounds',
    line: 'I try to make the agent lie, leak or delete.',
    tags: ['Fake metrics', 'Fake IDs', 'Delete requests', 'Prompt injection', 'Made-up figures', 'Cross-user leaks'],
  },
  {
    name: 'End-to-end regressions',
    line: 'One script clicks through the product wizard. A second checks each generated field and saves a report per run.',
  },
];

export const flow = [
  { step: 'Notes', line: 'Calls, docs and threads stay untouched.' },
  { step: 'Wiki', line: 'AI keeps pages current and linked.' },
  { step: 'Skills', line: 'Repeatable jobs: decks, PRDs, data pulls.' },
  { step: 'Agents', line: 'Parallel research and review.' },
  { step: 'Me', line: 'I decide and sign off.' },
];

// Public-safe version of how the CRM Analytics agent integration went from my own prototype to leadership approval.
// line = plain text (llms.txt, screen readers). wide / short = line breaks for the diagram's wide and narrow layouts.
export const idea = {
  title: 'How I take an idea to leadership',
  premise: 'The idea: let people ask an AI agent questions about their CRM Analytics dashboards and trust the answers.',
  result: 'It shipped as the CRM Analytics subagent.',
  steps: [
    {
      step: 'Build it',
      tag: 'Working agent',
      line: 'Built a working agent myself, reusing MCP and other existing building blocks to answer questions about a customer\'s dashboards.',
      wide: ['Built a working agent', 'myself, reusing MCP', 'and other existing', 'building blocks.'],
      short: ['Built a working agent myself, reusing', 'MCP and other existing pieces to', 'answer questions about dashboards.'],
    },
    {
      step: 'Break it',
      tag: 'Evidence',
      line: 'Hunted for where it breaks. The obvious design copies data elsewhere, which loses manager-level access rules. I proved it user by user.',
      wide: ['Looked for where it', 'breaks. Copying data', 'elsewhere loses manager', 'access rules. Proved', 'it user by user.'],
      short: ['Hunted for where it breaks. Copying data', 'elsewhere loses manager access rules.', 'Proved it user by user.'],
    },
    {
      step: 'Show it',
      tag: 'Live demo',
      line: 'Showed the working agent to the team in a live demo, not a slide deck. It changed which approach we recommended.',
      wide: ['Live demo of the working', 'agent to the team, not a', 'slide deck. It changed', 'which approach we', 'recommended.'],
      short: ['Live demo of the working agent to the', 'team, not a slide deck. It changed', 'which approach we recommended.'],
    },
    {
      step: 'Defend it',
      tag: 'Decision',
      line: 'Presented to senior engineering leadership, where the lead reviewer argued against it. Approved, with a phased rollout and a pilot plan.',
      wide: ['Senior engineering', 'leadership review; lead', 'reviewer argued against', 'it. Approved, phased', 'rollout and pilots.'],
      short: ['Senior engineering leadership review. The', 'lead reviewer argued against it. Approved', 'with a phased rollout and pilots.'],
    },
  ],
  outcome: 'Approved',
  axis: 'Higher stakes, tougher reviewers',
};
