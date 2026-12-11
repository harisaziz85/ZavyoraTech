/**
 * WebMCP (Web Model Context Protocol) Browser Tool Registration
 * Exposes Zavyora Tech's verified studio tools to in-browser AI agents
 * via navigator.modelContext.registerTool() and provideContext() on page load.
 */

let webMcpRegistered = false;

export function registerZavyoraWebMcpTools() {
  if (webMcpRegistered || typeof navigator === 'undefined') return;
  if (typeof window !== 'undefined' && window.__zavyoraWebMcpRegistered) {
    webMcpRegistered = true;
    return;
  }

  const modelContext = navigator.modelContext;
  if (!modelContext) return;

  const tools = [
    {
      name: 'get_company_info',
      description:
        'Get verified Zavyora Tech studio details, Sargodha HQ address, direct contact email and phone, track record, and key page URLs.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => ({
        name: 'Zavyora Tech',
        website: 'https://zavyoratech.com',
        email: 'info@zavyoratech.com',
        phone: '+92 329 1525284',
        address: 'Rehman Plaza, University Road, Sargodha, Punjab, Pakistan',
        coordinates: { latitude: 32.0836, longitude: 72.6711 },
        stats: {
          projectsCompleted: '150+',
          clientSatisfaction: '98%',
          countriesServed: '15+',
          retentionRate: '99.8%',
        },
        ipOwnership: '100% client ownership of source code and intellectual property',
        pages: {
          home: 'https://zavyoratech.com/',
          about: 'https://zavyoratech.com/about',
          services: 'https://zavyoratech.com/services',
          projects: 'https://zavyoratech.com/projects',
          blogs: 'https://zavyoratech.com/blogs',
          faqs: 'https://zavyoratech.com/faqs',
          contact: 'https://zavyoratech.com/contact',
          privacyPolicy: 'https://zavyoratech.com/privacy-policy',
          termsAndConditions: 'https://zavyoratech.com/terms-and-conditions',
        },
      }),
    },
    {
      name: 'list_services',
      description:
        'List Zavyora Tech software engineering services (Web Development, App Development, Artificial Intelligence, UI/UX Design, Digital Marketing & SEO, SaaS Design & Labs).',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Optional keyword to filter services (e.g. web, mobile, ai, saas, seo, design).',
          },
        },
      },
      execute: async (input = {}) => {
        const services = [
          {
            id: 'web-dev',
            name: 'Web Development',
            headline: 'High-Performance Next.js & React Web Platforms',
            tech: ['Next.js', 'React', 'Node.js', 'Go', 'GraphQL', 'PostgreSQL'],
            url: 'https://zavyoratech.com/services',
          },
          {
            id: 'app-dev',
            name: 'App Development',
            headline: 'Fluid Native-Performance iOS & Android Apps',
            tech: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
            url: 'https://zavyoratech.com/services',
          },
          {
            id: 'ai',
            name: 'Artificial Intelligence (AI)',
            headline: 'Autonomous LLMs, Multi-Agent Workflows & RAG',
            tech: ['Python', 'PyTorch', 'FastAPI', 'Pinecone', 'LangGraph'],
            url: 'https://zavyoratech.com/services',
          },
          {
            id: 'uiux',
            name: 'UI/UX Design',
            headline: 'Human-Centric Digital Interfaces & Design Systems',
            tech: ['Figma', 'Design Systems', 'Prototyping'],
            url: 'https://zavyoratech.com/services',
          },
          {
            id: 'marketing',
            name: 'Digital Marketing & SEO',
            headline: 'Data-Driven Technical SEO, GEO & Growth Acquisition',
            tech: ['Technical SEO', 'GEO', 'CRO', 'Analytics'],
            url: 'https://zavyoratech.com/services',
          },
          {
            id: 'saas',
            name: 'SaaS Design & Labs',
            headline: 'Multi-Tenant B2B Cloud SaaS Architecture',
            tech: ['Kubernetes', 'Stripe Billing', 'Multi-Tenant PostgreSQL'],
            url: 'https://zavyoratech.com/services',
          },
        ];

        const q = String(input?.query || '').trim().toLowerCase();
        if (!q) return { services };
        return {
          services: services.filter((s) => JSON.stringify(s).toLowerCase().includes(q)),
        };
      },
    },
    {
      name: 'list_products_and_projects',
      description:
        'List Zavyora Tech proprietary SaaS products and featured client case studies with URLs and tech stacks.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => ({
        saasProducts: [
          {
            id: 'aetherflow',
            name: 'AetherFlow OS',
            category: 'Multi-Cloud Kubernetes Orchestrator',
            url: 'https://zavyoratech.com/products/aetherflow',
          },
          {
            id: 'neuracortex',
            name: 'NeuraCortex AI',
            category: 'Enterprise Multi-Agent Cognitive Automation Engine',
            url: 'https://zavyoratech.com/products/neuracortex',
          },
          {
            id: 'vaultpay',
            name: 'VaultPay Ledger',
            category: 'Fintech Payment & Metered Billing Engine',
            url: 'https://zavyoratech.com/products/vaultpay',
          },
          {
            id: 'omnisync',
            name: 'OmniSync Studio',
            category: 'Real-Time 60 FPS WebAssembly Architecture Canvas',
            url: 'https://zavyoratech.com/products/omnisync',
          },
        ],
        featuredProjects: [
          { id: 1, title: 'Aether Cloud Platform', url: 'https://zavyoratech.com/projects/1' },
          { id: 2, title: 'NeuraFlow Agentic AI', url: 'https://zavyoratech.com/projects/2' },
          { id: 3, title: 'PulsePay FinTech Suite', url: 'https://zavyoratech.com/projects/3' },
        ],
      }),
    },
    {
      name: 'submit_project_inquiry',
      description:
        'Submit a software development project inquiry directly to Zavyora Tech to receive an architectural review within 24 hours.',
      inputSchema: {
        type: 'object',
        required: ['name', 'email', 'message'],
        properties: {
          name: { type: 'string', description: 'Client full name' },
          email: { type: 'string', format: 'email', description: 'Client work email address' },
          message: { type: 'string', description: 'Project brief, scope, and technical goals' },
          company: { type: 'string', description: 'Optional company or organization name' },
          phone: { type: 'string', description: 'Optional phone number' },
          service: { type: 'string', description: 'Requested service (e.g. Web Development, Mobile Apps, AI & Automation)' },
          budget: { type: 'string', description: 'Estimated budget range' },
        },
      },
      execute: async (input) => {
        const res = await fetch('/api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input || {}),
        });
        return await res.json();
      },
    },
    {
      name: 'subscribe_newsletter',
      description: 'Subscribe an email address to the Zavyora Tech engineering and AI newsletter.',
      inputSchema: {
        type: 'object',
        required: ['email'],
        properties: {
          email: { type: 'string', format: 'email', description: 'Email address to subscribe' },
        },
      },
      execute: async (input) => {
        const res = await fetch('/api/subscribe.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: input?.email || '' }),
        });
        return await res.json();
      },
    },
  ];

  if (typeof modelContext.registerTool === 'function') {
    webMcpRegistered = true;
    for (const tool of tools) {
      try {
        modelContext.registerTool(tool);
      } catch {
        // Ignore duplicate registration
      }
    }
  } else if (typeof modelContext.provideContext === 'function') {
    webMcpRegistered = true;
    try {
      modelContext.provideContext({ tools });
    } catch {
      // Ignore browser-specific errors
    }
  }
}

// Re-attempt on DOMContentLoaded / load in case an agent injects navigator.modelContext after initial script evaluation
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', registerZavyoraWebMcpTools, { once: true });
  window.addEventListener('load', registerZavyoraWebMcpTools, { once: true });
}
