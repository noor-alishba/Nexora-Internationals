export type ServiceVisual =
  | "neural"
  | "flow"
  | "code"
  | "browser"
  | "blocks"
  | "server"
  | "process"
  | "transform";

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  description: string[];
  icon: "Brain" | "Workflow" | "Code2" | "Globe" | "Boxes" | "Server" | "Cog" | "Rocket";
  visual: ServiceVisual;
  tags: string[];
  capabilities: { title: string; text: string }[];
  benefits: string[];
  approach: string[];
  /** Slugs of project detail pages that show this service in practice (shown as "Related projects"). */
  relatedProjects?: string[];
};

export const services: Service[] = [
  {
    slug: "ai-solutions",
    title: "AI Development & AI Solutions",
    short: "Practical AI — agents, assistants and models that do real work inside your business.",
    intro:
      "We design and build AI systems that answer questions, analyse data, draft content and support decisions — grounded in your own information and kept under human control.",
    description: [
      "Most companies don't need “more AI”. They need one or two well-built systems that remove a real bottleneck. We start with the problem, choose the right model for it, and build the surrounding logic that makes the output reliable.",
      "Our AI work covers large-language-model applications, retrieval over your own documents, agent workflows that use tools, and classical machine-learning models for prediction and classification.",
    ],
    icon: "Brain",
    visual: "neural",
    tags: ["LLM Apps", "AI Agents", "RAG", "Machine Learning"],
    capabilities: [
      { title: "AI agents & assistants", text: "Multi-step agents that read, reason and act through your tools, with approval checkpoints where they matter." },
      { title: "Chatbots with memory", text: "Conversational assistants that keep context across a session for support, sales or internal help desks." },
      { title: "Document intelligence", text: "Search, summarise and answer questions over contracts, policies, reports and knowledge bases." },
      { title: "Predictive models", text: "Classification and scoring models trained on your data, evaluated properly before they ship." },
      { title: "Generative content tools", text: "Copy, image and report generation tuned to your brand voice and review process." },
      { title: "AI integration", text: "Connecting models from providers such as OpenAI, Groq/Llama and others into your existing products." },
    ],
    benefits: [
      "Hours of manual reading, sorting and drafting handled in minutes",
      "Explainable outputs your team can check and trust",
      "Human-in-the-loop controls for sensitive decisions",
      "Model choices made for cost, speed and privacy — not hype",
    ],
    approach: ["Use-case discovery", "Data & model selection", "Prototype & evaluate", "Production build", "Monitor & improve"],
    relatedProjects: ["soc-aid", "vulnerability-triage-agent", "decode-labs-chatbot", "decode-labs-writer", "decode-labs-image-studio"],
  },
  {
    slug: "intelligent-automation",
    title: "Intelligent Automation",
    short: "Workflows that move data, files and decisions between your systems — automatically.",
    intro:
      "We combine workflow platforms like n8n with custom code and AI steps to automate the repetitive work that slows your team down.",
    description: [
      "Intelligent automation goes a step beyond simple “if this, then that”. Data is validated, cleaned and enriched on the way through, and AI steps can classify, summarise or route items before a person ever sees them.",
      "We build automations that are documented, observable and easy to change — so they keep working as your business evolves.",
    ],
    icon: "Workflow",
    visual: "flow",
    tags: ["n8n", "Workflows", "Integrations", "AI Steps"],
    capabilities: [
      { title: "n8n workflow development", text: "Self-hosted or cloud workflows with triggers, branching, error handling and retries." },
      { title: "Data cleaning pipelines", text: "Merge, de-duplicate, validate and standardise data from CSVs, spreadsheets and APIs." },
      { title: "File & document automation", text: "Organise, convert and route files automatically based on type, content or rules." },
      { title: "API integrations", text: "Connect CRMs, email, spreadsheets, databases and internal tools through their APIs." },
      { title: "AI-assisted steps", text: "Classify, extract or summarise content inside a workflow before it moves on." },
      { title: "Reporting automation", text: "Scheduled reports and exports delivered as Excel, PDF or dashboards." },
    ],
    benefits: [
      "Fewer manual hand-offs and copy-paste errors",
      "Consistent, validated data across every system",
      "Processes that run on schedule, around the clock",
      "Clear run logs so you always know what happened",
    ],
    approach: ["Map the process", "Design the workflow", "Build & connect", "Test with real data", "Hand over & support"],
    relatedProjects: ["n8n-file-automation", "universal-csv-automation"],
  },
  {
    slug: "software-development",
    title: "Software Development",
    short: "Custom applications engineered around how your business actually works.",
    intro:
      "From internal tools to customer-facing platforms, we build maintainable software with clean architecture, tests and documentation.",
    description: [
      "Off-the-shelf software forces you to change your process to fit the tool. Custom software does the opposite. We build applications that match your workflow, integrate with your stack and can grow with you.",
      "Every build includes version control, automated tests where they add value, and documentation your team can actually use.",
    ],
    icon: "Code2",
    visual: "code",
    tags: ["Python", "TypeScript", "APIs", "Testing"],
    capabilities: [
      { title: "Web applications", text: "Dashboards, portals and SaaS products built on modern, well-supported frameworks." },
      { title: "Backend & APIs", text: "Secure REST APIs and services in Python or Node.js, designed for scale." },
      { title: "Internal tools", text: "Admin panels, approval systems and data tools that replace spreadsheets." },
      { title: "Security-focused software", text: "Triage, risk-scoring and reporting tools for security and IT teams." },
      { title: "Testing & QA", text: "Automated test suites so new features don't break existing ones." },
      { title: "Documentation", text: "Installation, usage and architecture docs delivered with the code." },
    ],
    benefits: [
      "Software shaped around your process, not the other way round",
      "Clean, documented code you fully own",
      "Built to be extended as requirements change",
      "Lower long-term cost than stacking subscriptions",
    ],
    approach: ["Requirements", "Architecture", "Iterative sprints", "QA & testing", "Launch & maintain"],
    relatedProjects: ["vulnerability-triage-agent", "soc-aid"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    short: "Fast, beautiful websites that turn visitors into enquiries.",
    intro:
      "We design and develop professional websites and web platforms with strong performance, SEO foundations and polished interaction design.",
    description: [
      "Your website is often the first conversation a client has with your company. We build sites that load fast, read clearly, work on every screen and make it easy for visitors to take the next step.",
      "We work with Next.js, React and TypeScript, and can connect your site to forms, CRMs, email providers and analytics.",
    ],
    icon: "Globe",
    visual: "browser",
    tags: ["Next.js", "React", "SEO", "UI/UX"],
    capabilities: [
      { title: "Corporate websites", text: "Multi-page company sites with clear structure, strong typography and motion." },
      { title: "Landing pages", text: "Focused campaign pages built to convert, with fast load times." },
      { title: "UI/UX design", text: "Wireframes, design systems and interactive prototypes before development." },
      { title: "Technical SEO", text: "Metadata, structured data, sitemaps and semantic HTML from day one." },
      { title: "Forms & integrations", text: "Working contact forms, email delivery and CRM connections." },
      { title: "Performance & accessibility", text: "Optimised assets, responsive layouts and accessible interactions." },
    ],
    benefits: [
      "A professional first impression on every device",
      "Search-engine-friendly structure from launch",
      "Fast pages that keep visitors engaged",
      "Easy-to-update content and configuration",
    ],
    approach: ["Discovery & content", "Design system", "Development", "SEO & performance", "Launch & support"],
    relatedProjects: ["saakin-technologies-website", "gulf-shore-real-estate", "multi-task-solutions-website", "work-excellence-website"],
  },
  {
    slug: "custom-technology-solutions",
    title: "Custom Technology Solutions",
    short: "When the problem doesn't fit a template, we engineer the answer.",
    intro:
      "We combine AI, automation and software engineering into tailored solutions for problems that standard tools don't solve.",
    description: [
      "Some challenges sit between categories: part data problem, part workflow problem, part product. We scope these carefully, prototype quickly to prove the approach, then build a production-ready solution.",
      "You get one accountable team across design, engineering and AI — no hand-offs between agencies.",
    ],
    icon: "Boxes",
    visual: "blocks",
    tags: ["Prototyping", "Architecture", "AI + Software"],
    capabilities: [
      { title: "Solution architecture", text: "Choosing the right components, hosting and integrations for your constraints." },
      { title: "Proof-of-concept builds", text: "Fast prototypes that test feasibility before major investment." },
      { title: "Data-driven tools", text: "Applications that turn raw data into scores, reports and decisions." },
      { title: "System integration", text: "Making separate systems behave like one connected platform." },
      { title: "Legacy modernisation", text: "Moving spreadsheet- or script-based processes into maintainable software." },
      { title: "Ongoing evolution", text: "Iterative improvement as your requirements grow." },
    ],
    benefits: [
      "One team accountable end-to-end",
      "Risk reduced through early prototypes",
      "Solutions designed for your exact constraints",
      "Technology that becomes a competitive advantage",
    ],
    approach: ["Problem framing", "Prototype", "Validate", "Build", "Scale"],
  },
  {
    slug: "it-solutions",
    title: "IT Solutions",
    short: "Reliable infrastructure, security-aware practices and technical support.",
    intro:
      "We help businesses set up, secure and maintain the technology their teams depend on every day.",
    description: [
      "Technology only creates value when it works reliably. We help with deployment, hosting, access management and security-aware practices, and we provide technical support for the systems we build.",
      "Our security-focused projects — such as alert triage and vulnerability prioritisation tools — inform how we approach every deployment.",
    ],
    icon: "Server",
    visual: "server",
    tags: ["Deployment", "Security", "Support", "Cloud"],
    capabilities: [
      { title: "Deployment & hosting", text: "Setting up production environments, domains and SSL for your applications." },
      { title: "Security-aware setup", text: "Secrets management, access control and safe defaults from the start." },
      { title: "Security tooling", text: "Tools that help analysts triage alerts and prioritise vulnerabilities." },
      { title: "Monitoring", text: "Uptime and error monitoring so issues are caught early." },
      { title: "Technical support", text: "Help-desk style support for the systems we deliver." },
      { title: "IT consulting", text: "Practical advice on tools, stacks and vendor choices." },
    ],
    benefits: [
      "Stable systems your team can depend on",
      "Security considered from day one",
      "Faster issue resolution",
      "Clear guidance on technology decisions",
    ],
    approach: ["Assess", "Plan", "Implement", "Monitor", "Support"],
    relatedProjects: ["soc-aid", "vulnerability-triage-agent"],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    short: "Turn slow, manual business processes into streamlined digital ones.",
    intro:
      "We analyse how work flows through your organisation and automate the steps that are repetitive, error-prone or slow.",
    description: [
      "Onboarding, approvals, invoicing, reporting, lead handling — every business has processes that eat time. We map them end-to-end, identify what should be automated, and build it with the right mix of workflow tools and custom code.",
      "The goal is simple: your people spend their time on judgement and relationships, not on moving data around.",
    ],
    icon: "Cog",
    visual: "process",
    tags: ["Process Mapping", "Approvals", "Reporting", "CRM"],
    capabilities: [
      { title: "Process discovery", text: "Mapping current workflows and finding the highest-value automation opportunities." },
      { title: "Approval workflows", text: "Digital request, review and sign-off flows with notifications." },
      { title: "Lead & CRM automation", text: "Capture, enrich, route and follow up on leads automatically." },
      { title: "Document processing", text: "Extract, validate and file information from incoming documents." },
      { title: "Scheduled reporting", text: "Automated weekly and monthly reports in Excel or PDF." },
      { title: "Notifications & alerts", text: "The right person told at the right time, via email or chat." },
    ],
    benefits: [
      "Faster turnaround on everyday processes",
      "Fewer errors and missed steps",
      "Clear visibility of where work is",
      "Teams freed for higher-value work",
    ],
    approach: ["Map", "Prioritise", "Automate", "Measure", "Refine"],
    relatedProjects: ["universal-csv-automation"],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    short: "A practical roadmap from where you are today to a modern, AI-ready business.",
    intro:
      "We help organisations modernise step by step — combining strategy, software, automation and AI into a realistic plan.",
    description: [
      "Digital transformation fails when it's treated as one giant project. We break it into achievable stages, each delivering visible value, so momentum builds and teams adopt the change.",
      "We look at your processes, data and tools together, then deliver the website, software, automation and AI pieces that move you forward.",
    ],
    icon: "Rocket",
    visual: "transform",
    tags: ["Strategy", "Roadmaps", "Modernisation", "AI Readiness"],
    capabilities: [
      { title: "Technology assessment", text: "A clear picture of your current tools, data and processes." },
      { title: "Transformation roadmap", text: "Prioritised, staged plan with realistic milestones." },
      { title: "AI readiness", text: "Preparing data and processes so AI can be adopted safely." },
      { title: "Platform modernisation", text: "Moving from spreadsheets and disconnected tools to integrated systems." },
      { title: "Team enablement", text: "Documentation and walkthroughs so your team owns the new tools." },
      { title: "Continuous improvement", text: "Ongoing review and iteration after each stage." },
    ],
    benefits: [
      "A clear, staged plan instead of a vague ambition",
      "Quick wins that build momentum",
      "Technology aligned with business goals",
      "A foundation ready for AI",
    ],
    approach: ["Assess", "Roadmap", "Quick wins", "Scale", "Optimise"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
