export type Faq = { q: string; a: string; category: FaqCategory };
export type FaqCategory =
  | "Company & Services"
  | "AI Solutions"
  | "Automation"
  | "Web & Software"
  | "Working Together"
  | "Support";

export const faqCategories: FaqCategory[] = [
  "Company & Services",
  "AI Solutions",
  "Automation",
  "Web & Software",
  "Working Together",
  "Support",
];

export const faqs: Faq[] = [
  {
    category: "Company & Services",
    q: "What does Nexora Internationals do?",
    a: "We are a technology company that builds AI solutions, intelligent automation, custom software and professional websites. We help businesses remove manual work, make better use of their data and present themselves professionally online.",
  },
  {
    category: "Company & Services",
    q: "Which services do you offer?",
    a: "AI development and AI solutions, intelligent automation, software development, web development, custom technology solutions, IT solutions, business process automation and digital transformation. Each service has its own page with full details.",
  },
  {
    category: "Company & Services",
    q: "Do you work with businesses outside the United States?",
    a: "Yes. We work remotely with clients internationally and plan communication around your time zone.",
  },
  {
    category: "AI Solutions",
    q: "What kind of AI solutions can you build?",
    a: "AI agents and assistants, chatbots with memory, document question-answering, content and image generation tools, predictive machine-learning models, and AI features integrated into your existing software.",
  },
  {
    category: "AI Solutions",
    q: "Will AI make decisions without human review?",
    a: "Only if you want it to. For sensitive areas — security, finance, compliance — we design human-in-the-loop checkpoints so a person approves important actions. Our SOC-Aid project is an example: autonomous blocking is disabled and an analyst approves every decision.",
  },
  {
    category: "AI Solutions",
    q: "Is my data safe when you use AI models?",
    a: "We choose models and providers with your privacy requirements in mind, keep API keys in secure environment variables, send models only the data they need, and can recommend self-hosted options where data must stay in-house.",
  },
  {
    category: "Automation",
    q: "Which processes can be automated?",
    a: "Anything repetitive and rule-based is a good candidate: moving data between systems, cleaning spreadsheets and CSVs, organising files, generating reports, routing leads, sending notifications and handling approvals.",
  },
  {
    category: "Automation",
    q: "Which automation tools do you use?",
    a: "We frequently use n8n for workflows, combined with custom JavaScript, Python or Node.js where more control is needed. We also integrate with the APIs of the tools you already use.",
  },
  {
    category: "Web & Software",
    q: "What technologies do you build websites with?",
    a: "Our main stack is Next.js, React, TypeScript and Tailwind CSS, with animation libraries such as GSAP and Framer Motion. For backends and AI work we use Python and Node.js.",
  },
  {
    category: "Web & Software",
    q: "Will my website be mobile-friendly and SEO-ready?",
    a: "Yes. Every site we build is responsive across phones, tablets and desktops, and includes page titles, meta descriptions, Open Graph tags, a sitemap and semantic HTML.",
  },
  {
    category: "Web & Software",
    q: "Do I own the code you build?",
    a: "Yes. Once the project is complete and paid for, you own the source code and documentation.",
  },
  {
    category: "Working Together",
    q: "How does your working process look?",
    a: "Discovery, then planning and design, then development in iterative stages with regular reviews, followed by testing, launch and ongoing support.",
  },
  {
    category: "Working Together",
    q: "What do you need from me to start a project?",
    a: "A short description of your goals, the problem you want solved, any existing systems or data involved, your timeline and a contact person. If you're not sure about the details, we'll help you define them during discovery.",
  },
  {
    category: "Working Together",
    q: "How long does a typical project take?",
    a: "It depends on scope. A focused automation or landing page can take a short time, while a custom platform or AI system takes longer. We give you a clear timeline after discovery.",
  },
  {
    category: "Support",
    q: "Do you provide support after launch?",
    a: "Yes. We offer technical support and maintenance for the systems we deliver, including fixes, updates and improvements.",
  },
  {
    category: "Support",
    q: "How do I request technical support?",
    a: "Visit the Support page or send us a message through the contact form, selecting “Technical Support”. Include what happened, when, and any screenshots or error messages.",
  },
];
