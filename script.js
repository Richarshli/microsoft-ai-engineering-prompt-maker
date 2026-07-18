const fields = {
  platform: document.getElementById('platform'),
  role: document.getElementById('role'),
  goal: document.getElementById('goal'),
  context: document.getElementById('context'),
  requirements: document.getElementById('requirements'),
  format: document.getElementById('format'),
  tone: document.getElementById('tone'),
  constraints: document.getElementById('constraints')
};

const output = document.getElementById('output');

function clean(value, fallback) {
  return value.trim() || fallback;
}

function buildPrompt() {
  const requirements = clean(fields.requirements.value, 'No additional requirements supplied.')
    .split('\n')
    .filter(Boolean)
    .map((item, index) => `${index + 1}. ${item.replace(/^[-*\d.\s]+/, '')}`)
    .join('\n');

  return `You are acting as a ${clean(fields.role.value, 'Microsoft AI Engineer')}.

PLATFORM
${fields.platform.value}

OBJECTIVE
${clean(fields.goal.value, 'Create a reliable Microsoft AI engineering solution.')}

PROJECT CONTEXT
${clean(fields.context.value, 'Use Microsoft AI engineering best practices and explain assumptions clearly.')}

REQUIREMENTS
${requirements}

EXPECTED OUTPUT
Return the answer as: ${fields.format.value}.
Use a ${fields.tone.value.toLowerCase()} tone.

ENGINEERING STANDARDS
- Use secure coding and responsible AI practices.
- Never hard-code secrets, API keys, passwords, or connection strings.
- Use environment variables or a secure secret-management service.
- Include validation, error handling, logging, and testing guidance where applicable.
- Clearly separate prerequisites, implementation steps, code, deployment, and troubleshooting.
- State any assumptions before making them.
- Prefer Microsoft-supported SDKs and services when appropriate.

CONSTRAINTS
${clean(fields.constraints.value, 'Do not invent unavailable features. Explain limitations and provide safe alternatives.')}

Before giving the final answer, review the solution for accuracy, security, completeness, and beginner usability.`;
}

document.getElementById('generateBtn').addEventListener('click', () => {
  output.textContent = buildPrompt();
});

document.getElementById('copyBtn').addEventListener('click', async () => {
  await navigator.clipboard.writeText(output.textContent);
  const button = document.getElementById('copyBtn');
  const oldText = button.textContent;
  button.textContent = 'Copied!';
  setTimeout(() => button.textContent = oldText, 1400);
});

document.getElementById('clearBtn').addEventListener('click', () => {
  fields.role.value = '';
  fields.goal.value = '';
  fields.context.value = '';
  fields.requirements.value = '';
  fields.constraints.value = '';
  output.textContent = 'Your generated Microsoft AI engineering prompt will appear here.';
});

const templates = {
  'azure-chatbot': {
    platform: 'Azure OpenAI Service',
    role: 'Senior Azure AI Engineer',
    goal: 'Design and build a secure customer-support chatbot using Azure OpenAI Service.',
    context: 'The chatbot will answer customer questions, use company knowledge, and support a web application.',
    requirements: 'Use environment variables for secrets\nInclude a backend API\nAdd content filtering\nInclude logging and error handling\nProvide local setup and Azure deployment steps',
    format: 'Step-by-step instructions',
    tone: 'Beginner-friendly',
    constraints: 'Do not place Azure credentials in frontend code. Include responsible AI safeguards.'
  },
  rag: {
    platform: 'Microsoft Foundry',
    role: 'Microsoft RAG Solutions Architect',
    goal: 'Create a retrieval-augmented generation application for searching internal documents.',
    context: 'Documents include PDFs, Word files, policies, and knowledge-base articles.',
    requirements: 'Explain document ingestion\nUse vector search\nAdd citations to generated answers\nInclude evaluation metrics\nPrevent unsupported answers',
    format: 'Technical architecture document',
    tone: 'Technical and detailed',
    constraints: 'Protect private data and apply least-privilege access.'
  },
  'copilot-agent': {
    platform: 'Microsoft 365 Copilot',
    role: 'Microsoft Copilot Agent Designer',
    goal: 'Design a Copilot agent that helps employees answer policy and onboarding questions.',
    context: 'The audience is new employees who need fast, accurate answers from approved company content.',
    requirements: 'Define agent instructions\nSpecify approved knowledge sources\nAdd escalation rules\nInclude test cases\nExplain governance controls',
    format: 'Checklist',
    tone: 'Professional',
    constraints: 'The agent must not answer beyond approved company information.'
  },
  'code-review': {
    platform: 'GitHub Copilot',
    role: 'Senior Software Engineer and Security Reviewer',
    goal: 'Review a codebase and recommend improvements for reliability, security, and maintainability.',
    context: 'The project is a public GitHub repository intended for a professional portfolio.',
    requirements: 'Find bugs\nIdentify security risks\nRecommend code organization improvements\nAdd tests\nImprove README documentation',
    format: 'Markdown report',
    tone: 'Technical and detailed',
    constraints: 'Do not change behavior without explaining the impact.'
  }
};

document.querySelectorAll('.template').forEach(button => {
  button.addEventListener('click', () => {
    const template = templates[button.dataset.template];
    Object.entries(template).forEach(([key, value]) => {
      fields[key].value = value;
    });
    output.textContent = buildPrompt();
  });
});
