/**
 * PROJECTS
 *
 * Two kinds of project live here:
 *   • githubProjects — sourced from the actual GitHub repositories (each written after reading
 *     the repository's code and README). `liveUrl` is empty: none publish a live demo.
 *   • clientProjects — client UI/UX website design projects. Titles, descriptions, locations and
 *     tools come from each project's own Word document; images are the original files supplied in
 *     /public/Nexora-Portfolio Projects/<folder>/ (filenames unchanged).
 *
 *   • externalProjects — live websites that link straight out to the site itself (new tab). Projects page ONLY,
 *     title only: no descriptions, technologies or personal names are shown for them.
 *
 *   • portfolioOnlyProjects — every other folder in /public/Nexora-Portfolio Projects (21 design
 *     projects: packaging, branding, logos, print, social media…). Projects page + detail pages ONLY.
 *
 * Display orders:
 *   • homeProjects       — Client 1-4, then GitHub 1-7 (homepage deck — 11 projects, unchanged)
 *   • portfolioProjects  — all 25 client projects with the 7 GitHub projects spread through them (Projects page)
 * `number` is assigned from the position in each list, so reordering never needs manual renumbering.
 *
 * If Supabase is configured (see docs/SUPABASE.md) lib/projects-source.ts reads the same shape from
 * the database; this file stays the fallback and the seed source.
 */

export type ProjectVisual = "soc" | "vuln" | "files" | "csv" | "chat" | "writer" | "image" | "site";
export type ProjectKind = "client" | "github";

export type ProjectImage = {
  /** URL-encoded path under /public, or an absolute https URL (e.g. Supabase Storage). */
  src: string;
  alt: string;
  /** Short caption, e.g. "Home page". */
  label: string;
  /** Intrinsic size in px (optional — only used for the full-size viewer's placeholder ratio). */
  width?: number;
  height?: number;
};

export type Project = {
  id: string;
  number: string;
  kind: ProjectKind;
  title: string;
  category: string;
  priority: "high" | "medium";
  summary: string;
  description: string;
  features: string[];
  /** GitHub: processing pipeline. Client: the key pages designed. */
  pipeline: string[];
  /** GitHub: technologies. Client: skills & design tools from the project document. */
  tech: string[];
  repoUrl?: string;
  sourceUrl?: string;
  liveUrl?: string;
  /** SVG illustration (GitHub projects). */
  visual?: ProjectVisual;
  theme: "navy" | "red" | "blue" | "white";
  /** Client projects */
  /** Kind of design work, e.g. "UI/UX Design", "Packaging Design", "Logo Design". */
  service?: string;
  /** Folder under /public/Nexora-Portfolio Projects this project's images come from. */
  sourceFolder?: string;
  client?: string;
  location?: string;
  cover?: ProjectImage;
  images?: ProjectImage[];
  /** Live website: the card opens this URL in a new tab instead of a detail page. */
  externalUrl?: string;
  /** Last time the project was edited (Supabase `updated_at`). Static projects have no genuine date, so it is left undefined. */
  updatedAt?: string;
};

export const githubProjects: Project[] = [
  {
    id: "soc-aid",
    kind: "github",
    number: "01",
    title: "SOC-Aid",
    category: "Agentic AI · Cybersecurity",
    priority: "high",
    summary: "Evidence-aware agentic AI that helps security analysts triage alerts.",
    description:
      "SOC-Aid turns a raw security alert into an explainable investigation result. A LangGraph agent parses and validates the alert, correlates related activity by user, source IP and event type, extracts authentication evidence, scores risk deterministically, and only then asks an LLM for analysis grounded in that evidence. Autonomous blocking is disabled — a human SOC analyst always approves the final decision.",
    features: [
      "Alert parsing & validation",
      "Related-alert correlation",
      "Deterministic, explainable risk score (capped at 100)",
      "Failed-login evidence & pattern detection",
      "Hallucination safeguards",
      "Human analyst approval required",
    ],
    pipeline: ["Alert", "Parse", "Correlate", "Evidence", "Risk", "AI Analysis", "Human Review"],
    tech: ["Python", "LangGraph", "LangChain", "Groq", "Gradio", "Pydantic", "Pytest"],
    repoUrl: "https://github.com/noor-alishba/SOC-Aid",
    visual: "soc",
    theme: "navy",
  },
  {
    id: "vulnerability-triage-agent",
    kind: "github",
    number: "02",
    title: "Vulnerability Triage & Prioritization Agent",
    category: "AI · Security Analytics",
    priority: "high",
    summary: "Context-aware vulnerability scoring with AI remediation guidance and PDF reports.",
    description:
      "An AI-assisted system that ranks vulnerabilities by real business risk rather than CVSS alone. It weighs CVSS severity (40%), internet exposure (20%), production environment (15%), business criticality (15%) and sensitive data (10%), classifies each finding as Critical, High, Medium or Low, and generates remediation recommendations with an LLM. Results are exported as JSON, CSV, an executive summary and a professional PDF security report. It triages and prioritises — it does not scan or exploit.",
    features: [
      "Weighted contextual risk scoring",
      "Four-level priority classification",
      "AI-assisted remediation recommendations",
      "Executive summary",
      "JSON, CSV & PDF reports",
      "Automated pytest suite",
    ],
    pipeline: ["Findings", "Context", "Score", "Prioritise", "AI Advice", "Report"],
    tech: ["Python", "Groq", "gpt-oss-20b", "Pandas", "ReportLab", "Pytest"],
    repoUrl: "https://github.com/hira72154/Vulnerability_Triage_Agent",
    visual: "vuln",
    theme: "red",
  },
  {
    id: "n8n-file-automation",
    kind: "github",
    number: "03",
    title: "n8n File Automation",
    category: "Workflow Automation",
    priority: "high",
    summary: "A self-hosted n8n workflow that sorts files into folders by extension.",
    description:
      "A lightweight automation that keeps folders tidy without manual effort. An n8n workflow triggers a local Node.js/Express API, which scans the input folder and moves each file into a folder named after its extension — photo.jpg to jpg/, report.pdf to pdf/. The API returns a JSON report of processed, moved and failed files.",
    features: [
      "n8n manual trigger workflow",
      "HTTP request to a local Node.js API",
      "Extension-based file organisation",
      "JSON run report (processed / moved / failed)",
      "Fully self-hosted",
    ],
    pipeline: ["Trigger", "HTTP Request", "Node.js API", "Sort by Type", "Report"],
    tech: ["n8n", "Node.js", "Express.js", "JavaScript"],
    repoUrl: "https://github.com/noor-alishba/n8n-file-automation",
    visual: "files",
    theme: "white",
  },
  {
    id: "decode-labs-chatbot",
    kind: "github",
    number: "04",
    title: "AI Chatbot with Memory",
    category: "Generative AI · Decode Labs",
    priority: "medium",
    summary: "A conversational assistant that remembers the whole session.",
    description:
      "Part of the Decode Labs generative-AI collection. The chatbot keeps the full conversation history and sends it with every request to Llama 3.1 (8B Instant) through the Groq API, so answers stay in context across the conversation. API keys are loaded securely from environment variables.",
    features: [
      "Session-long conversation memory",
      "Llama 3.1 8B Instant via Groq",
      "System-prompt guided behaviour",
      "Environment-based API key handling",
      "Graceful error handling",
    ],
    pipeline: ["User", "History", "Groq · Llama 3.1", "Reply", "Memory"],
    tech: ["Python", "Groq", "Llama 3.1", "python-dotenv"],
    repoUrl: "https://github.com/hira72154/Decode_labs",
    sourceUrl: "https://github.com/hira72154/Decode_labs/blob/main/bot.py",
    visual: "chat",
    theme: "blue",
  },
  {
    id: "decode-labs-writer",
    kind: "github",
    number: "05",
    title: "AI Marketing Copy Writer",
    category: "Generative AI · Decode Labs",
    priority: "medium",
    summary: "Platform- and tone-aware marketing copy for LinkedIn, Instagram and email.",
    description:
      "Part of the Decode Labs collection. The writer collects the product, audience, platform (LinkedIn, Instagram or Email) and tone, validates every input, then builds a structured prompt for Llama 3.1 on Groq. Users can tune creativity with temperature and top-p controls to get copy that fits each channel.",
    features: [
      "Platform selection: LinkedIn, Instagram, Email",
      "Five tones: Professional, Friendly, Exciting, Luxury, Casual",
      "Validated inputs",
      "Temperature & top-p creativity controls",
      "Structured prompt engineering",
    ],
    pipeline: ["Brief", "Platform", "Tone", "Prompt", "Llama 3.1", "Copy"],
    tech: ["Python", "Groq", "Llama 3.1", "Prompt Engineering"],
    repoUrl: "https://github.com/hira72154/Decode_labs",
    sourceUrl: "https://github.com/hira72154/Decode_labs/blob/main/writer.py",
    visual: "writer",
    theme: "navy",
  },
  {
    id: "decode-labs-image-studio",
    kind: "github",
    number: "06",
    title: "Multimodal Image Generation Studio",
    category: "Generative AI · Decode Labs",
    priority: "medium",
    summary: "A Streamlit studio that turns ideas into images with style presets.",
    description:
      "Part of the Decode Labs collection. A Streamlit web app where users describe an image, choose resolution, aspect ratio, number of images and a style preset, and the studio uses Llama on Groq to enrich the prompt before generating the images through the Pollinations image API.",
    features: [
      "Streamlit web interface",
      "Resolution & aspect-ratio settings",
      "Multiple images per prompt",
      "Style presets (Realistic, Cinematic, Anime…)",
      "LLM-enhanced prompts",
    ],
    pipeline: ["Idea", "Settings", "Prompt Boost", "Generate", "Gallery"],
    tech: ["Python", "Streamlit", "Groq", "Llama 3.1", "Pollinations", "Pillow"],
    repoUrl: "https://github.com/hira72154/Decode_labs",
    sourceUrl: "https://github.com/hira72154/Decode_labs/blob/main/image.py",
    visual: "image",
    theme: "red",
  },
  {
    id: "universal-csv-automation",
    kind: "github",
    number: "07",
    title: "Universal CSV Automation",
    category: "Data Automation · n8n",
    priority: "medium",
    summary: "Merge, clean, validate and export multiple CSV files to Excel automatically.",
    description:
      "An n8n workflow that reads several CSV files, combines them into one dataset and cleans it: column names are standardised, empty rows removed, emails normalised, duplicates dropped and invalid amounts filtered out. The cleaned data is converted to an Excel report and saved automatically.",
    features: [
      "Reads & merges multiple CSVs",
      "Standardised column names",
      "Email normalisation",
      "Duplicate removal",
      "Amount validation",
      "Automatic Excel export",
    ],
    pipeline: ["CSV Files", "Combine", "Clean", "Dedupe", "Validate", "Excel"],
    tech: ["n8n", "JavaScript", "Node.js", "CSV", "XLSX"],
    repoUrl: "https://github.com/hira72154/universal-csv-automation",
    visual: "csv",
    theme: "blue",
  },
];

/* ───────────────────────── Client UI/UX projects ───────────────────────── */

const ROOT = "/Nexora-Portfolio Projects";
const img = (folder: string, file: string, label: string, width: number, height: number, client: string): ProjectImage => ({
  src: encodeURI(`${ROOT}/${folder}/${file}`),
  alt: `${client} — ${label} (website UI/UX design)`,
  label,
  width,
  height,
});

const SAAKIN = "Uiux saakin tech";
const saakin = (file: string, label: string, w: number, h: number) => img(SAAKIN, file, label, w, h, "Saakin Technologies");
const GULF = "Uiux. Gulf shore Dubai";
const gulf = (file: string, label: string, w: number, h: number) => img(GULF, file, label, w, h, "Gulf Shore Real Estate");
const MULTI = "Uiux multitask";
const multi = (file: string, label: string, w: number, h: number) => img(MULTI, file, label, w, h, "Multi Task Solutions");
const WORK = "Uiux work excellence";
const work = (file: string, label: string, w: number, h: number) => img(WORK, file, label, w, h, "Work Excellence");

export const clientProjects: Project[] = [
  {
    id: "saakin-technologies-website",
    service: "UI/UX Design",
    sourceFolder: "Uiux saakin tech",
    number: "01",
    kind: "client",
    title: "Saakin Technologies — IT Services Website",
    category: "UI/UX Design · IT Services Website",
    priority: "high",
    client: "Saakin Technologies",
    location: "Doha, Qatar",
    summary: "A complete corporate website UI/UX for a Doha-based technology and IT solutions company.",
    description:
      "A professional website UI/UX project for Saakin Technologies, a Doha, Qatar-based technology and IT solutions company. The interfaces showcase IT support, cybersecurity, cloud solutions, software development and digital services, with intuitive navigation, structured content and a consistent corporate identity designed for the Qatari market.",
    features: [
      "Home, About Us, Services and Contact pages",
      "IT support, managed IT and Co-IT service pages",
      "Cybersecurity, cloud, Microsoft platform & SharePoint pages",
      "Web, mobile, iOS and Flutter development pages",
      "SEO, digital marketing and sales & outsourcing pages",
      "Blog page and a consistent corporate identity",
    ],
    pipeline: ["Home", "Services", "IT Support", "Cybersecurity", "Cloud", "Development", "Contact"],
    tech: ["UI/UX Design", "Website Design", "Web Interface Design", "Axure RP 9.1"],
    theme: "navy",
    cover: saakin("00b958246330725.69c262a2323aa.webp", "Project presentation", 1400, 929),
    images: [
      saakin("00b958246330725.69c262a2323aa.webp", "Project presentation", 1400, 929),
      saakin("Home-Page-Saakin-Tech.jpg.jpeg", "Home page", 1920, 7164),
      saakin("About-Us-Page-Saakin-Tech.jpg.jpeg", "About Us", 1920, 6569),
      saakin("Services-Page-Saakin-Tech.jpg.jpeg", "Services", 1920, 3415),
      saakin("Services-Area-Page-Saakin-Tech.jpg.jpeg", "Services area", 1920, 3395),
      saakin("IT-Support-Page-Saakin-Tech.jpg.jpeg", "IT support", 1920, 10535),
      saakin("IT-Support-Page-Saakin-Tech-1.jpg.jpeg", "IT support (version 2)", 1920, 6890),
      saakin("Manage-IT-Support-Page-Saakin-Tech.jpg.jpeg", "Managed IT support", 1920, 6768),
      saakin("Co-IT-Page-Saakin-Tech.jpg.jpeg", "Co-IT", 1920, 7768),
      saakin("Apple-Mac-IT-Support-Page-Saakin-Tech.jpg.jpeg", "Apple Mac IT support", 1920, 7068),
      saakin("Cybersecurity-Page-Saakin-Tech.jpg.jpeg", "Cybersecurity", 1905, 9354),
      saakin("Strategic-Secure-IT-Page-Saakin-Tech.jpg.jpeg", "Strategic secure IT", 1920, 9551),
      saakin("Cloud-Services-Page-Saakin-Tech.jpg.jpeg", "Cloud services", 1920, 7285),
      saakin("Microsoft-Platform-Page-Saakin-Tech.jpg.jpeg", "Microsoft platform", 1920, 7165),
      saakin("Share-Point-Page-Saakin-Tech.jpg.jpeg", "SharePoint development", 1920, 6964),
      saakin("Linux-Administrator-Page-Saakin-Tech.jpg.jpeg", "Linux administrator", 1920, 5766),
      saakin("Window-Administrator-Page-Saakin-Tech.jpg.jpeg", "Windows administrator", 1920, 4929),
      saakin("Web-Development-Page-Saakin-Tech.jpg.jpeg", "Web development", 1920, 7770),
      saakin("Mobile-Application-Us-Page-Saakin-Tech.jpg.jpeg", "Mobile app development", 1920, 12404),
      saakin("IOS-Development-Page-Saakin-Tech.jpg.jpeg", "iOS development", 1920, 5729),
      saakin("Flutter-Development-Page-Saakin-Tech.jpg.jpeg", "Flutter development", 1920, 8733),
      saakin("A-360-Page-Saakin-Tech.jpg.jpeg", "A360", 1920, 8345),
      saakin("Project-Delivery-Page-Saakin-Tech.jpg.jpeg", "Project delivery", 1920, 7370),
      saakin("Top-SEO-Page-Saakin-Tech.jpg.jpeg", "SEO services", 1920, 9841),
      saakin("Digital-Marketing-Page-Saakin-Tech.jpg.jpeg", "Digital marketing", 1920, 7972),
      saakin("Sales-&-Outsourcing-Page-Saakin-Tech.jpg.jpeg", "Sales & outsourcing", 1920, 12584),
      saakin("Sale-Outsourcing-Page-Saakin-Tech.jpg.jpeg", "Sales & outsourcing (version 2)", 1920, 12584),
      saakin("Blog-Page-Saakin-Tech.jpg.jpeg", "Blog", 1920, 4852),
      saakin("Contact-Us-Page-Saakin-Tech.jpg.jpeg", "Contact Us", 1920, 4906),
    ],
  },
  {
    id: "gulf-shore-real-estate",
    service: "UI/UX Design",
    sourceFolder: "Uiux. Gulf shore Dubai",
    number: "02",
    kind: "client",
    title: "Gulf Shore Real Estate & Dubai Investments",
    category: "UI/UX Design · Real Estate Website",
    priority: "high",
    client: "Gulf Shore Real Estate & Dubai Investments",
    location: "Dubai",
    summary: "Modern real estate website interfaces for property listings, services and Dubai investment.",
    description:
      "Modern website interfaces designed for Gulf Shore Real Estate and Dubai Investments, delivering professional page layouts, intuitive navigation and user-focused experiences. The designs highlight property listings, real estate services and essential business information through clean, structured visuals.",
    features: [
      "Home and landing pages",
      "Buy and rent property listing pages",
      "Property and product detail pages",
      "Invest in Dubai and Why Dubai pages",
      "Services, tourism and about pages",
      "Contact page with consultation form and map",
    ],
    pipeline: ["Home", "Buy", "Rent", "Property Detail", "Invest in Dubai", "Services", "Contact"],
    tech: ["UI/UX Design", "Website Design", "Figma", "Real Estate Website Design"],
    theme: "white",
    cover: gulf("68d9b0246333095.69c269346ffbd.webp", "Project presentation", 1400, 933),
    images: [
      gulf("68d9b0246333095.69c269346ffbd.webp", "Project presentation", 1400, 933),
      gulf("Home-Page.jpg.jpeg", "Home page", 915, 2437),
      gulf("Landing-Zone.jpg.jpeg", "Landing zone", 918, 1976),
      gulf("About-Us.jpg.jpeg", "About Us", 1366, 3311),
      gulf("Our-Services.jpg.jpeg", "Our services", 913, 1799),
      gulf("Service-Page.jpg.jpeg", "Service page", 1366, 5534),
      gulf("Buy-Page.jpg.jpeg", "Buy a property", 1919, 6275),
      gulf("Rent-Page.jpg.jpeg", "Rent a property", 1919, 7740),
      gulf("Property-Detail.jpg.jpeg", "Property detail", 1366, 4924),
      gulf("Product-Detail.jpg.jpeg", "Product detail", 1920, 8551),
      gulf("Invest -In-Dubai-Page.jpg.jpeg", "Invest in Dubai", 1366, 4458),
      gulf("Invest -In-Dubai-Page -2.jpg.jpeg", "Invest in Dubai (version 2)", 1366, 4419),
      gulf("Why-Dubai.jpg.jpeg", "Why Dubai", 915, 3662),
      gulf("Tourism-Dubai.jpg.jpeg", "Tourism Dubai", 921, 3239),
      gulf("Contact-Us.jpg.jpeg", "Contact Us", 1920, 5348),
    ],
  },
  {
    id: "multi-task-solutions-website",
    service: "UI/UX Design",
    sourceFolder: "Uiux multitask",
    number: "03",
    kind: "client",
    title: "Multi Task Solutions — Business Website",
    category: "UI/UX Design · Business Website",
    priority: "medium",
    client: "Multi Task Solutions Pvt. Ltd.",
    location: "Qatar & Pakistan",
    summary: "A business website UI/UX presenting services, company information and digital solutions.",
    description:
      "A professional business website UI/UX project for Multi Task Solutions Pvt. Ltd., focusing on modern web design, intuitive navigation and user-friendly layouts. Structured page designs showcase the company's business services, company information and digital solutions while maintaining a consistent visual identity.",
    features: [
      "Two home page design versions",
      "About Us page",
      "Services page",
      "Contact Us page",
      "Mobile screen presentation",
      "Consistent visual identity across pages",
    ],
    pipeline: ["Home", "About Us", "Services", "Contact"],
    tech: ["UI/UX Design", "Website Design", "Web Interface Design", "Axure RP 9.1"],
    theme: "navy",
    cover: multi("3f3cb3246336695.69c2762047c12.webp", "Mobile screens presentation", 1400, 933),
    images: [
      multi("3f3cb3246336695.69c2762047c12.webp", "Mobile screens presentation", 1400, 933),
      multi("Home-Page.jpg.jpeg", "Home page", 2119, 6442),
      multi("Multi-Home-Page.jpg.jpeg", "Home page (version 2)", 1920, 7268),
      multi("About-Us.jpg.jpeg", "About Us", 1920, 8489),
      multi("Service-Page.jpg.jpeg", "Services", 1920, 5323),
      multi("Contact-Us.jpg.jpeg", "Contact Us", 1920, 8123),
    ],
  },
  {
    id: "work-excellence-website",
    service: "UI/UX Design",
    sourceFolder: "Uiux work excellence",
    number: "04",
    kind: "client",
    title: "Work Excellence — Business Solutions Website",
    category: "UI/UX Design · Business Website",
    priority: "medium",
    client: "Work Excellence",
    location: "USA",
    summary: "Website UI/UX for a USA-based business solutions company, with clear service presentation.",
    description:
      "A professional website UI/UX project for Work Excellence, a USA-based business solutions company. Modern web page layouts with intuitive navigation, clear service presentation and a user-focused interface strengthen the company's digital presence and communicate its business offerings effectively.",
    features: [
      "Modern web page layouts",
      "Intuitive navigation",
      "Clear service presentation",
      "User-focused interface",
      "Desktop and laptop presentation mockups",
    ],
    pipeline: ["Layouts", "Navigation", "Services", "Interface"],
    tech: ["UI/UX Design", "Website Design", "Web Interface Design", "Axure RP 9.1"],
    theme: "white",
    cover: work("5166df151444585.630c8fa65b497.jpg.jpeg", "UI design overview", 3000, 2000),
    images: [
      work("5166df151444585.630c8fa65b497.jpg.jpeg", "UI design overview", 3000, 2000),
      work("3ff33c151444585.630c8fa65c04d.jpg.jpeg", "Laptop mockup — workspace", 3840, 2829),
      work("4578c1151444585.630c8fa659cba.jpg.jpeg", "Desktop mockup", 3000, 2000),
      work("e1e691151444585.630c8fa65a8b3.jpg.jpeg", "Laptop mockup — in use", 3840, 2560),
    ],
  },
];


/* ───────────── Additional client portfolio projects (Projects page only) ─────────────
 * One project per folder in /public/Nexora-Portfolio Projects. Titles, descriptions and skills
 * come from each folder's Word document; images are the original files in that folder.
 * These are NOT shown in the homepage deck (homeProjects is unchanged).
 */
const pimg = (folder: string, file: string, label: string, client: string, width?: number, height?: number): ProjectImage => ({
  src: encodeURI(`${ROOT}/${folder}/${file}`),
  alt: `${client} — ${label}`,
  label,
  width,
  height,
});

export const portfolioOnlyProjects: Project[] = [
  {
    id: "paragon-skincare-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Paragon — Skincare & Beauty Packaging",
    category: "Packaging Design · Skincare",
    priority: "medium",
    client: "Paragon",
    summary: "Cohesive packaging for Paragon's serums and face-wash tubes.",
    description:
      "Packaging designed for Paragon's skincare range, including anti-acne serums, anti-aging serum, Vitamin C serum and face wash tubes. Distinctive product labels with balanced layouts, refined typography and cohesive visual branding across the product collection.",
    features: ["Anti-acne serum labels", "Anti-aging serum label", "Vitamin C serum label", "Face wash tube designs", "Cohesive branding across the collection"],
    pipeline: ["Serums", "Face Wash Tubes", "Labels", "Brand System"],
    tech: ["Cosmetic Packaging Design", "Skincare Branding", "Product Label Design", "Graphic Design"],
    theme: "white",
    sourceFolder: "Paragon",
    cover: pimg("Paragon", "1e5fa0246334179.69c26d01a0ce6.webp", "Serum bottle — natural setting", "Paragon", 1400, 1400),
    images: [
      pimg("Paragon", "1e5fa0246334179.69c26d01a0ce6.webp", "Serum bottle — natural setting", "Paragon", 1400, 1400),
      pimg("Paragon", "a5d29a246334179.69c26d019dafc.webp", "Serum bottle in hand", "Paragon", 1400, 1400),
      pimg("Paragon", "c50da3246334179.69c26d019e325.webp", "Serum bottle — botanical flat lay", "Paragon", 1400, 933),
      pimg("Paragon", "59b53e246334179.69c26d01a0603.webp", "Serum bottle — wooden display", "Paragon", 1400, 788),
      pimg("Paragon", "223f8a246334179.69c26d019f84b.webp", "Face wash tube — outdoor shot", "Paragon", 1400, 1089),
      pimg("Paragon", "7046fc246334179.69c26d019f161.webp", "Face wash tube — tropical display", "Paragon", 1400, 1055),
      pimg("Paragon", "5dd882246334179.69c26d019ff05.webp", "Face wash tube & box", "Paragon", 1400, 1050),
      pimg("Paragon", "ff5178246334179.69c26d019c952.webp", "Face wash tube & box — wood surface", "Paragon", 1400, 1120),
      pimg("Paragon", "ea0705246334179.69c26d019d251.webp", "Face wash tube — bowl display", "Paragon", 1400, 1089),
      pimg("Paragon", "744a8c246334179.69c26d01a13a7.webp", "Face wash tubes — front & back", "Paragon", 1400, 1050),
      pimg("Paragon", "799bc7246334179.69c26d01a22a8.webp", "Face wash tube range", "Paragon", 1400, 1165),
      pimg("Paragon", "c0080d246334179.69c26d019ea88.webp", "Face wash tube — front & back labels", "Paragon", 1400, 1050),
    ],
  },
  {
    id: "qds-family-restaurant-branding",
    number: "00",
    kind: "client",
    service: "Restaurant Branding",
    title: "QDs Family Restaurant — Branding & Menu Design",
    category: "Branding · Restaurant",
    priority: "medium",
    client: "QDs Family Restaurant",
    summary: "A full restaurant branding package: menus, promotional flexes and banners.",
    description:
      "A complete visual branding package for QDs Family Restaurant, including menu designs, promotional flexes, banners and restaurant branding materials. Focused on appealing food visuals and consistent brand presentation across print and promotional designs.",
    features: ["Menu designs", "Promotional flexes", "Banners", "Restaurant branding materials", "Consistent print presentation"],
    pipeline: ["Menus", "Flexes", "Banners", "Brand Materials"],
    tech: ["Restaurant Branding", "Menu Design", "Print Design", "Graphic Design"],
    theme: "navy",
    sourceFolder: "RestaurantQds",
    cover: pimg("RestaurantQds", "96cbd4175398713.64b2e1b28a10d.webp", "Folded menu — cover", "QDs Family Restaurant", 1400, 1167),
    images: [
      pimg("RestaurantQds", "96cbd4175398713.64b2e1b28a10d.webp", "Folded menu — cover", "QDs Family Restaurant", 1400, 1167),
      pimg("RestaurantQds", "948862175398713.64b2e1b288200.webp", "Folded menu — inside", "QDs Family Restaurant", 1400, 891),
      pimg("RestaurantQds", "5bb178175398713.64b2e1b28914d.webp", "Menu — price list", "QDs Family Restaurant", 1400, 891),
      pimg("RestaurantQds", "113x36.jpg.jpeg", "Burger flex · 113 × 36", "QDs Family Restaurant", 8136, 2592),
      pimg("RestaurantQds", "78x40.jpg.jpeg", "Pizza & sandwich flex · 78 × 40", "QDs Family Restaurant", 5616, 2880),
      pimg("RestaurantQds", "55x80.jpg.jpeg", "Burger poster · 55 × 80", "QDs Family Restaurant", 3960, 5760),
      pimg("RestaurantQds", "30x48.jpg.jpeg", "Burger poster · 30 × 48", "QDs Family Restaurant", 2160, 3456),
      pimg("RestaurantQds", "30x48-2.jpg.jpeg", "Pizza deal poster · 30 × 48", "QDs Family Restaurant", 2160, 3456),
      pimg("RestaurantQds", "22.5x48.jpg.jpeg", "Pizza deal poster · 22.5 × 48", "QDs Family Restaurant", 1620, 3456),
      pimg("RestaurantQds", "22.5x48-1.jpg.jpeg", "Burger poster · 22.5 × 48", "QDs Family Restaurant", 1620, 3456),
      pimg("RestaurantQds", "21x6.jpg.jpeg", "Banner design · 21 × 6", "QDs Family Restaurant"),
      pimg("RestaurantQds", "17x3.jpg.jpeg", "Fast-food banner · 17 × 3", "QDs Family Restaurant", 14688, 2592),
      pimg("RestaurantQds", "7x9.jpg.jpeg", "Pizza poster · 7 × 9", "QDs Family Restaurant", 6048, 7776),
      pimg("RestaurantQds", "7x6.jpg.jpeg", "QDs brand poster · 7 × 6", "QDs Family Restaurant", 6048, 5184),
      pimg("RestaurantQds", "6x4.jpg.jpeg", "Pizza deal flex · 6 × 4", "QDs Family Restaurant", 5184, 3456),
      pimg("RestaurantQds", "5x4.jpg.jpeg", "Burger flex · 5 × 4", "QDs Family Restaurant", 4464, 3600),
      pimg("RestaurantQds", "5x4-1.jpg.jpeg", "QDs brand flex · 5 × 4", "QDs Family Restaurant", 4320, 3456),
      pimg("RestaurantQds", "4x4.jpg.jpeg", "Burger flex · 4 × 4", "QDs Family Restaurant", 3456, 3456),
    ],
  },
  {
    id: "merit-pharmaceuticals-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Merit Pharmaceuticals — Pharmaceutical Packaging",
    category: "Packaging Design · Pharmaceutical",
    priority: "medium",
    client: "Merit Pharmaceuticals",
    summary: "Syrup boxes, sachets and tablet boxes for a full pharmaceutical range.",
    description:
      "Packaging designed for Merit Pharmaceuticals' product range, including medicine syrups, sachets and tablet boxes. Clear, product-focused layouts with professional labelling and consistent visual presentation across different pharmaceutical formats.",
    features: ["Syrup box designs", "Sachet packaging", "Tablet & supplement boxes", "Professional labelling", "Consistent presentation across formats"],
    pipeline: ["Syrup Boxes", "Sachets", "Tablet Boxes", "Labels"],
    tech: ["Pharmaceutical Packaging", "Packaging Design", "Label Design", "Graphic Design"],
    theme: "white",
    sourceFolder: "Medicalmerit pharmacy",
    cover: pimg("Medicalmerit pharmacy", "17a693146059159.62a995f6a6441.jpg.jpeg", "Cartimin-D supplement box", "Merit Pharmaceuticals", 2500, 1750),
    images: [
      pimg("Medicalmerit pharmacy", "17a693146059159.62a995f6a6441.jpg.jpeg", "Cartimin-D supplement box", "Merit Pharmaceuticals", 2500, 1750),
      pimg("Medicalmerit pharmacy", "72d43e146059159.62a995f6a976e.jpg.jpeg", "Vitapil-X & Mi-Pro boxes", "Merit Pharmaceuticals", 2500, 1750),
      pimg("Medicalmerit pharmacy", "c84b18146059159.62a995f6a7a61.jpg.jpeg", "Bedford box", "Merit Pharmaceuticals", 2500, 1750),
      pimg("Medicalmerit pharmacy", "d43d54146059159.62a995f6a89ca.jpg.jpeg", "Supplement box", "Merit Pharmaceuticals", 2500, 1750),
      pimg("Medicalmerit pharmacy", "c64ec3146059159.62a995f6a9ec0.jpg.jpeg", "Calsil effervescent tablet box", "Merit Pharmaceuticals", 2500, 1750),
      pimg("Medicalmerit pharmacy", "Design-1.jpg.jpeg", "Merivital syrup box", "Merit Pharmaceuticals", 2200, 1572),
      pimg("Medicalmerit pharmacy", "Design-2.jpg.jpeg", "Peppermint syrup box", "Merit Pharmaceuticals", 2200, 1572),
      pimg("Medicalmerit pharmacy", "Free Open Syrup Box Mockup 22.jpg.jpeg", "Glofen syrup box", "Merit Pharmaceuticals", 2200, 1572),
      pimg("Medicalmerit pharmacy", "Free Open Syrup Box Mockup 222.jpg.jpeg", "Podina syrup box", "Merit Pharmaceuticals", 2200, 1572),
      pimg("Medicalmerit pharmacy", "Free Open Syrup Box Mockup 2222.jpg.jpeg", "Al-Arid syrup box", "Merit Pharmaceuticals", 2200, 1572),
      pimg("Medicalmerit pharmacy", "Free Open Syrup Box Mockup 22222.jpg.jpeg", "Glowmint syrup box", "Merit Pharmaceuticals", 2200, 1572),
      pimg("Medicalmerit pharmacy", "Free Open Syrup Box Mockup 222222.jpg.jpeg", "Dr. Zecough syrup box", "Merit Pharmaceuticals", 2200, 1572),
      pimg("Medicalmerit pharmacy", "box-mockup-square-slim-size-04.jpg.jpeg", "Merit product box", "Merit Pharmaceuticals", 3500, 2300),
      pimg("Medicalmerit pharmacy", "Foil Sachet Packaging Mockup Free PSD.jpg.jpeg", "Vitamin C supplement sachet", "Merit Pharmaceuticals", 3500, 2500),
      pimg("Medicalmerit pharmacy", "Free Photorealistic Cardboard Package Box Mockup PSD.jpg.jpeg", "Vitamin C supplement box", "Merit Pharmaceuticals", 4000, 3000),
    ],
  },
  {
    id: "elixir-skincare-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Elixir Skincare — Beauty & Personal Care Packaging",
    category: "Packaging Design · Skincare",
    priority: "medium",
    client: "Elixir Skincare",
    summary: "Face wash, serums and shampoo labels with one consistent brand look.",
    description:
      "Packaging designed for Elixir Skincare's product range, including face wash, anti-acne serums, anti-aging serum and shampoo. Distinctive product labels with refined typography, clean layouts and consistent visual branding give each product a professional, market-ready presentation.",
    features: ["Serum bottles & boxes", "Shampoo bottle labels", "Face wash labels", "Refined typography", "Consistent brand presentation"],
    pipeline: ["Serums", "Shampoo", "Face Wash", "Labels"],
    tech: ["Cosmetic Packaging Design", "Skincare Branding", "Product Label Design", "Graphic Design"],
    theme: "white",
    sourceFolder: "Elixir skin care",
    cover: pimg("Elixir skin care", "5a6db7213960251.674f8b367a1e3.webp", "Serum & box — pink variant", "Elixir Skincare", 1400, 1050),
    images: [
      pimg("Elixir skin care", "554f16213960251.674f8b367a831.webp", "Vitamin C serum & box", "Elixir Skincare", 1400, 1050),
      pimg("Elixir skin care", "5a6db7213960251.674f8b367a1e3.webp", "Serum & box — pink variant", "Elixir Skincare", 1400, 1050),
      pimg("Elixir skin care", "6f59db213960251.674f8b367addb.webp", "Anti-acne serum & box", "Elixir Skincare", 1400, 1050),
      pimg("Elixir skin care", "d9a5cb213960251.674f8b367b551.webp", "Serum & box — blue variant", "Elixir Skincare", 1400, 1050),
      pimg("Elixir skin care", "039272213959999.674f89d04a746.webp", "Coconut shampoo bottle", "Elixir Skincare", 1400, 1120),
      pimg("Elixir skin care", "7a972c213959999.674f89d049b7c.webp", "Coffee shampoo bottle", "Elixir Skincare", 1400, 1120),
      pimg("Elixir skin care", "fe5d6f213959999.674f89d04a12b.webp", "Mint shampoo bottle", "Elixir Skincare", 1400, 1120),
      pimg("Elixir skin care", "be1f9c213959999.674f89d049333.webp", "Shampoo range — back labels", "Elixir Skincare", 1400, 1120),
      pimg("Elixir skin care", "a123c2213960079.674f8a2bc91e1.webp", "Shampoo bottles — front & back", "Elixir Skincare", 1400, 1120),
      pimg("Elixir skin care", "aacaa6213960079.674f8a2bc8bbe.webp", "Premium shampoo bottle", "Elixir Skincare", 1400, 1120),
      pimg("Elixir skin care", "b0c459213960079.674f8a2bc9774.webp", "Premium shampoo — front & back", "Elixir Skincare", 1400, 1120),
    ],
  },
  {
    id: "safety-fire-solutions-print",
    number: "00",
    kind: "client",
    service: "Print Design",
    title: "Safety Fire Solutions — Magazine, Poster & Stationery",
    category: "Print Design · Corporate",
    priority: "medium",
    client: "Safety Fire Solutions",
    summary: "Magazine layouts, promotional posters and branded stationery.",
    description:
      "A collection of corporate marketing materials for Safety Fire Solutions, including magazine layouts, promotional posters and branded stationery. Focused on professional layouts, clear communication and consistent corporate branding.",
    features: ["Magazine layouts", "Promotional posters & flyers", "Letterheads", "Business cards", "Consistent corporate branding"],
    pipeline: ["Magazine", "Posters", "Letterhead", "Business Cards"],
    tech: ["Magazine Design", "Poster Design", "Stationery Design", "Graphic Design"],
    theme: "navy",
    sourceFolder: "Safety fire solutions",
    cover: pimg("Safety fire solutions", "Safety fire solutions magazine design-1.jpg.jpeg", "Magazine design — 1", "Safety Fire Solutions", 4000, 3000),
    images: [
      pimg("Safety fire solutions", "Safety fire solutions magazine design-1.jpg.jpeg", "Magazine design — 1", "Safety Fire Solutions", 4000, 3000),
      pimg("Safety fire solutions", "Safety fire solutions magazine design-2.jpg.jpeg", "Magazine design — 2", "Safety Fire Solutions", 4000, 3000),
      pimg("Safety fire solutions", "Safety fire solutions magazine design-3.jpg.jpeg", "Magazine design — 3", "Safety Fire Solutions", 4000, 3000),
      pimg("Safety fire solutions", "Safety fire solutions magazine design-4.jpg.jpeg", "Magazine design — 4", "Safety Fire Solutions", 4000, 3000),
      pimg("Safety fire solutions", "Safety fire solutions magazine design-5.jpg.jpeg", "Magazine design — 5", "Safety Fire Solutions", 4000, 3000),
      pimg("Safety fire solutions", "A5 Flyer Realistic Mockup.jpg.jpeg", "A5 flyer — 1", "Safety Fire Solutions", 4555, 3416),
      pimg("Safety fire solutions", "A5 Flyer Realistic Mockup-2.jpg.jpeg", "A5 flyer — 2", "Safety Fire Solutions", 4555, 3416),
      pimg("Safety fire solutions", "A5 Flyer Realistic Mockup-3.jpg.jpeg", "A5 flyer — 3", "Safety Fire Solutions", 4555, 3416),
      pimg("Safety fire solutions", "A5 Flyer Realistic Mockup-4.jpg.jpeg", "A5 flyer — 4", "Safety Fire Solutions", 4555, 3416),
      pimg("Safety fire solutions", "A5 Flyer Realistic Mockup-5.jpg.jpeg", "A5 flyer — 5", "Safety Fire Solutions", 4555, 3416),
      pimg("Safety fire solutions", "A4-paper-mockup-free.jpg.jpeg", "Letterhead", "Safety Fire Solutions", 3500, 2300),
      pimg("Safety fire solutions", "a4-paper-mockup-free-1.jpg.jpeg", "Letterhead (version 2)", "Safety Fire Solutions", 3500, 2300),
      pimg("Safety fire solutions", "Al-Umer-Letter-Head.jpg.jpeg", "Al-Umer letterhead", "Safety Fire Solutions", 3500, 2300),
      pimg("Safety fire solutions", "Al-Umer-Letter-Head-2.jpg.jpeg", "Al-Umer letterhead (version 2)", "Safety Fire Solutions", 3500, 2300),
      pimg("Safety fire solutions", "Letter-Head-Business-Card.jpg.jpeg", "Letterhead & business card", "Safety Fire Solutions", 5000, 4096),
      pimg("Safety fire solutions", "Letter-Head-Business-Card-1.jpg.jpeg", "Letterhead & business card (version 2)", "Safety Fire Solutions", 5000, 4096),
      pimg("Safety fire solutions", "Letter-Head-Business-Card-2.jpg.jpeg", "Letterhead & business card (version 3)", "Safety Fire Solutions", 5000, 4096),
    ],
  },
  {
    id: "lura-organics-skincare-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Lura Organics — Skincare Packaging & Literature",
    category: "Packaging Design · Skincare",
    priority: "medium",
    client: "Lura Organics",
    summary: "A complete skincare packaging range with matching brand literature.",
    description:
      "A complete skincare packaging range for Lura Organics, including Brightening Serum, Vitamin Serum, Anti-Acne Serum and Face Wash, plus supporting brand literature — with a consistent visual identity across all product designs.",
    features: ["Brightening serum", "Vitamin C serum", "Anti-acne serum", "Face wash", "Product literature"],
    pipeline: ["Serums", "Face Wash", "Literature"],
    tech: ["Skincare Packaging", "Cosmetic Branding", "Label Design", "Graphic Design"],
    theme: "navy",
    sourceFolder: "Cosmetics_p1",
    cover: pimg("Cosmetics_p1", "Lura Organic Anti-Acne-Serum Bottle.jpg.jpeg", "Anti-acne serum bottles", "Lura Organics", 2811, 2500),
    images: [
      pimg("Cosmetics_p1", "Lura Organic Anti-Acne-Serum Bottle.jpg.jpeg", "Anti-acne serum bottles", "Lura Organics", 2811, 2500),
      pimg("Cosmetics_p1", "Lura Organic Anti-Acne-Serum.jpg.jpeg", "Anti-acne serum — literature", "Lura Organics", 2480, 3508),
      pimg("Cosmetics_p1", "Lura Organic Brightening-Serum.jpg.jpeg", "Brightening serum — literature", "Lura Organics", 2480, 3508),
      pimg("Cosmetics_p1", "Lura Organics Bright-Serum.jpg.jpeg", "Brightening serum bottles", "Lura Organics", 4500, 3200),
      pimg("Cosmetics_p1", "Lura Organics brightening serum-1.jpg.jpeg", "Brightening serum — leaflet", "Lura Organics", 4000, 3200),
      pimg("Cosmetics_p1", "Lura Organics Vitamin-C-Serum.jpg.jpeg", "Vitamin C serum bottles", "Lura Organics", 4000, 3000),
      pimg("Cosmetics_p1", "Lura Organic  Vitamin-C-Leterature.jpg.jpeg", "Vitamin C & brightening serum — literature", "Lura Organics", 2480, 3508),
      pimg("Cosmetics_p1", "Lura Organics Vitamin-C-Litterature.jpg.jpeg", "Vitamin C — literature (version 2)", "Lura Organics", 2200, 1400),
      pimg("Cosmetics_p1", "Lura Organic Nitor-Brightening-Face-Wash-1.jpg.jpeg", "Brightening face wash — leaflet", "Lura Organics", 3500, 2300),
      pimg("Cosmetics_p1", "Lura Organics Anti Acne Face wash-1.jpg.jpeg", "Anti-acne face wash — leaflet", "Lura Organics", 2119, 2000),
    ],
  },
  {
    id: "abd-safeties-brochures",
    number: "00",
    kind: "client",
    service: "Brochure Design",
    title: "ABD Safeties — Safety Equipment Branding & Brochures",
    category: "Print Design · Corporate Branding",
    priority: "medium",
    client: "ABD Safeties",
    summary: "Tri-fold brochures and brand literature for safety equipment and signage.",
    description:
      "Marketing and corporate materials for ABD Safeties, covering safety equipment, textile products, road safety signs and workplace safety signage. Tri-fold brochures and supporting brand literature with clear layouts and professional visual presentation.",
    features: ["Tri-fold brochures", "Safety equipment literature", "Road & workplace signage brochures", "Corporate brand presentation"],
    pipeline: ["Tri-fold Brochures", "Brand Literature"],
    tech: ["Brochure Design", "Corporate Branding", "Print Design", "Graphic Design"],
    theme: "white",
    sourceFolder: "ABD safety solutions",
    cover: pimg("ABD safety solutions", "Free-Tri-Fold-Mockup-PSD-File.jpg.jpeg", "Tri-fold brochure presentation", "ABD Safeties", 3000, 1988),
    images: [
      pimg("ABD safety solutions", "Free-Tri-Fold-Mockup-PSD-File.jpg.jpeg", "Tri-fold brochure presentation", "ABD Safeties", 3000, 1988),
      pimg("ABD safety solutions", "Backside-Trifold-Brochure-Title-Signs.jpg.jpeg", "Safety signs brochure — cover", "ABD Safeties", 3000, 2000),
      pimg("ABD safety solutions", "Backside-Trifold-Brochure-Title.jpg.jpeg", "Brochure — cover", "ABD Safeties", 2099, 1351),
      pimg("ABD safety solutions", "Backside-Trifold-Brochure.jpg.jpeg", "Brochure — outside", "ABD Safeties", 1808, 1387),
      pimg("ABD safety solutions", "Backside-Trifold-Brochure-Signs.jpg.jpeg", "Safety signs brochure — outside", "ABD Safeties", 1808, 1387),
      pimg("ABD safety solutions", "Innerside-Trifold-Brochure.jpg.jpeg", "Brochure — inside", "ABD Safeties", 1984, 1478),
      pimg("ABD safety solutions", "Innerside-Trifold-Brochure-Signs.jpg.jpeg", "Safety signs brochure — inside", "ABD Safeties", 1984, 1478),
    ],
  },
  {
    id: "meema-healthcare-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Meema Healthcare — Pharmaceutical & Skincare Packaging",
    category: "Packaging Design · Pharmaceutical",
    priority: "medium",
    client: "Meema Healthcare",
    summary: "Soap boxes, syrups and lotions across pharmaceutical and skincare lines.",
    description:
      "Packaging designed for a diverse range of Meema Healthcare products, covering pharmaceutical and skincare categories. Focused on clear labelling, product-specific layouts and consistent visual presentation across different product lines.",
    features: ["Medicated soap boxes", "Syrup bottle & box", "Lotion bottle", "Product boxes", "Consistent presentation across lines"],
    pipeline: ["Soap Boxes", "Syrup", "Lotion", "Boxes"],
    tech: ["Pharmaceutical Packaging", "Cosmetic Packaging", "Label Design", "Graphic Design"],
    theme: "white",
    sourceFolder: "Medical meema health care",
    cover: pimg("Medical meema health care", "028380146059159.62a995f6a814f.jpeg", "Frago anti-fungal soap box", "Meema Healthcare", 1200, 800),
    images: [
      pimg("Medical meema health care", "028380146059159.62a995f6a814f.jpeg", "Frago anti-fungal soap box", "Meema Healthcare", 1200, 800),
      pimg("Medical meema health care", "39fdd0146059159.62a995f6a9175.jpeg", "Accgon anti-acne soap box", "Meema Healthcare", 1200, 800),
      pimg("Medical meema health care", "4facda146059159.62a995f6a6c9c.jpeg", "Aquagen moisturizing soap box", "Meema Healthcare", 1200, 800),
      pimg("Medical meema health care", "Free Syrup Bottle Box Mockup (1).jpg.jpeg", "Syrup bottle & box", "Meema Healthcare", 2200, 1571),
      pimg("Medical meema health care", "38aea8146059159.62a995f6a72cd.jpg.jpeg", "Dr-Pain gel tube & box", "Meema Healthcare", 3500, 1879),
      pimg("Medical meema health care", "Free_Box_Mockup_3.jpg.jpeg", "Max Seed product box", "Meema Healthcare", 4000, 3000),
      pimg("Medical meema health care", "Lotion-Bottle-White-Mockup.jpg.jpeg", "Cooling lotion bottle & box", "Meema Healthcare", 3500, 2500),
    ],
  },
  {
    id: "xception-sports-logo",
    number: "00",
    kind: "client",
    service: "Logo Design",
    title: "Xception Sports — Sports Brand Logo",
    category: "Logo Design · Sports",
    priority: "medium",
    client: "Xception Sports",
    summary: "A bold, energetic logo for a sports brand.",
    description:
      "A bold and distinctive logo for Xception Sports, creating a dynamic brand identity that reflects energy, performance and the competitive spirit of the sports industry.",
    features: ["Primary logo", "Dynamic sports identity"],
    pipeline: ["Logo", "Brand Identity"],
    tech: ["Logo Design", "Brand Identity", "Sports Branding", "Adobe Illustrator"],
    theme: "navy",
    sourceFolder: "Logoxception sporta",
    cover: pimg("Logoxception sporta", "Xception Sports Logo.jpg.jpeg", "Xception Sports logo", "Xception Sports", 3000, 2250),
    images: [
      pimg("Logoxception sporta", "Xception Sports Logo.jpg.jpeg", "Xception Sports logo", "Xception Sports", 3000, 2250),
    ],
  },
  {
    id: "fezit-capsules-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "NG Organics Fezit — Capsule Packaging",
    category: "Packaging Design · Supplements",
    priority: "medium",
    client: "NG Organics",
    summary: "Retail packaging for Fezit weight management capsules.",
    description:
      "Packaging for NG Organics' Fezit Weight Management Capsules, focusing on a distinctive product identity, clear label hierarchy and professional packaging aesthetics for a polished retail presentation.",
    features: ["Capsule bottle label", "Supplement facts panel", "Product identity", "Retail presentation"],
    pipeline: ["Bottle Label", "Facts Panel"],
    tech: ["Pharmaceutical Packaging", "Product Label Design", "Packaging Design", "Graphic Design"],
    theme: "white",
    sourceFolder: "Fezit capsule",
    cover: pimg("Fezit capsule", "1616a9213959369.674f865882983.webp", "Capsule bottles — lifestyle shot", "NG Organics", 1400, 1050),
    images: [
      pimg("Fezit capsule", "1616a9213959369.674f865882983.webp", "Capsule bottles — lifestyle shot", "NG Organics", 1400, 1050),
      pimg("Fezit capsule", "74fa56213959369.674f865883066.webp", "Capsule bottles — product presentation", "NG Organics", 1400, 933),
      pimg("Fezit capsule", "6b4e09213959369.674f865883e8a.webp", "Bottle — front label", "NG Organics", 1400, 788),
      pimg("Fezit capsule", "1a6c3a213959369.674f865884b3d.webp", "Bottle — supplement facts", "NG Organics", 1400, 788),
      pimg("Fezit capsule", "7b7c5c213959369.674f865883757.webp", "Bottle — back label", "NG Organics", 1400, 788),
      pimg("Fezit capsule", "1eb9f9213959369.674f865884462.webp", "Capsule bottles — lifestyle shot (copy)", "NG Organics", 1400, 1050),
    ],
  },
  {
    id: "music-cover-art-youtube-soundcloud",
    number: "00",
    kind: "client",
    service: "Cover Art Design",
    title: "Music Cover Art & Digital Artwork — YouTube & SoundCloud",
    category: "Digital Artwork · Music",
    priority: "medium",
    client: "Music channels",
    summary: "Cover artwork and promotional visuals for music releases on YouTube and SoundCloud.",
    description:
      "A collection of professional music cover artworks and digital promotional visuals for YouTube and SoundCloud. Eye-catching backgrounds and music visuals with creative compositions, typography and platform-ready layouts that strengthen the visual identity of music releases.",
    features: ["Channel cover art", "Release artwork", "Platform-ready backgrounds", "Creative typography"],
    pipeline: ["Cover Art", "Backgrounds", "Channel Visuals"],
    tech: ["Cover Art Design", "Digital Artwork", "Social Media Design", "Graphic Design"],
    theme: "navy",
    sourceFolder: "Yt music background",
    cover: pimg("Yt music background", "17c212146059483.62a9973828920.jpg.jpeg", "Relaxifyme — lake artwork", "Music channels", 1400, 2100),
    images: [
      pimg("Yt music background", "04fde8146059483.62a9973829bdc.jpg.jpeg", "Relaxifyme — tree of life artwork", "Music channels", 1400, 2100),
      pimg("Yt music background", "17c212146059483.62a9973828920.jpg.jpeg", "Relaxifyme — lake artwork", "Music channels", 1400, 2100),
      pimg("Yt music background", "b94209146059483.62a99738267fd.jpg.jpeg", "Relaxifyme — sky artwork", "Music channels", 1400, 2100),
      pimg("Yt music background", "c2946a146059483.62a99738290ef.jpg.jpeg", "Relaxifyme — stone artwork", "Music channels", 1400, 2100),
      pimg("Yt music background", "be4388146059483.62a9973826fc4.jpg.jpeg", "Relaxifyme — banner", "Music channels", 1400, 788),
      pimg("Yt music background", "96099b146059483.62a997382773d.jpg.jpeg", "Relaxifyme — channel art", "Music channels", 1400, 910),
      pimg("Yt music background", "3f3c97146059483.62a99738295ea.jpg.jpeg", "Relaxifyme — typography on pebbles", "Music channels", 843, 596),
      pimg("Yt music background", "b30391146059483.62a997382621c.jpg.jpeg", "Relaxify Me — script on pebbles", "Music channels", 843, 596),
      pimg("Yt music background", "e6e7d7146059483.62a99738281b1.jpg.jpeg", "Relaxify Me — monochrome", "Music channels", 842, 596),
      pimg("Yt music background", "bf4024146059483.62a9973827ced.jpg.jpeg", "Relaxifyme — purple badge", "Music channels", 1400, 933),
      pimg("Yt music background", "384fc9146059901.62a998a8a4e64.jpg.jpeg", "Wiz Lead — sound wave artwork", "Music channels", 1400, 933),
      pimg("Yt music background", "dd5ffc146059901.62a998a8a395a.jpg.jpeg", "Wiz Lead — sound wave (version 2)", "Music channels", 1400, 933),
      pimg("Yt music background", "b78839146059901.62a998a8a444f.jpg.jpeg", "Wiz Lead — badge artwork", "Music channels", 1400, 991),
      pimg("Yt music background", "697762146059623.62a997b147f4c.jpg.jpeg", "Calligraphy artwork", "Music channels", 1400, 1458),
      pimg("Yt music background", "8b3b91146059623.62a997b14879c.jpg.jpeg", "Calligraphy & illustration artwork", "Music channels", 1400, 896),
    ],
  },
  {
    id: "ameer-adnan-injection-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Ameer & Adnan Pharmaceuticals — Infusion & Injection Packaging",
    category: "Packaging Design · Pharmaceutical",
    priority: "medium",
    client: "Ameer & Adnan Pharmaceuticals",
    summary: "Clear, consistent packaging for infusion and injection products.",
    description:
      "Pharmaceutical packaging for infusion and injection products, focusing on clear product information, professional label layouts and organised visual presentation to keep the product range consistent.",
    features: ["Injection box design", "Infusion packaging", "Clear product information", "Consistent range presentation"],
    pipeline: ["Injection Boxes", "Infusion Packaging"],
    tech: ["Pharmaceutical Packaging", "Label Design", "Packaging Design", "Graphic Design"],
    theme: "white",
    sourceFolder: "MedicalAmeer Adnan",
    cover: pimg("MedicalAmeer Adnan", "41c37c175399069.64b2e352ce78b.webp", "Mano-P injection box", "Ameer & Adnan Pharmaceuticals", 1400, 1232),
    images: [
      pimg("MedicalAmeer Adnan", "41c37c175399069.64b2e352ce78b.webp", "Mano-P injection box", "Ameer & Adnan Pharmaceuticals", 1400, 1232),
      pimg("MedicalAmeer Adnan", "e28348175399069.64b2e352cc451.webp", "Mano-P injection box — alternate view", "Ameer & Adnan Pharmaceuticals", 1400, 1232),
      pimg("MedicalAmeer Adnan", "Free PSD Product Packaging Box Mockup 2.jpg.jpeg", "Bipfo infusion box — design 1", "Ameer & Adnan Pharmaceuticals", 5000, 3750),
      pimg("MedicalAmeer Adnan", "Free PSD Product Packaging Box Mockup 3.jpg.jpeg", "Bipfo infusion box — design 2", "Ameer & Adnan Pharmaceuticals", 5000, 3750),
      pimg("MedicalAmeer Adnan", "Free PSD Product Packaging Box Mockup 4.jpg.jpeg", "Bipfo infusion box — design 3", "Ameer & Adnan Pharmaceuticals", 5000, 3750),
    ],
  },
  {
    id: "ibrahim-perfumes-logo",
    number: "00",
    kind: "client",
    service: "Logo Design",
    title: "Ibrahim Perfumes — Brand Logo",
    category: "Logo Design · Fragrance",
    priority: "medium",
    client: "Ibrahim Perfumes",
    summary: "A refined calligraphic logo for a fragrance brand.",
    description:
      "A distinctive logo for Ibrahim Perfumes, creating a refined brand identity that reflects the elegance and appeal of the fragrance industry, with memorable typography and a professional visual style.",
    features: ["Calligraphic logo mark", "Brand identity presentation"],
    pipeline: ["Logo", "Brand Identity"],
    tech: ["Logo Design", "Brand Identity", "Adobe Illustrator", "Graphic Design"],
    theme: "navy",
    sourceFolder: "LogoIbrahim perfume",
    cover: pimg("LogoIbrahim perfume", "08f42e146059377.62a996c76fc43.jpg.jpeg", "Logo on ornamental pattern", "Ibrahim Perfumes", 1400, 1400),
    images: [
      pimg("LogoIbrahim perfume", "08f42e146059377.62a996c76fc43.jpg.jpeg", "Logo on ornamental pattern", "Ibrahim Perfumes", 1400, 1400),
      pimg("LogoIbrahim perfume", "7e5fab146059377.62a996c7702f8.jpg.jpeg", "Calligraphy logo — monochrome", "Ibrahim Perfumes", 1400, 1642),
    ],
  },
  {
    id: "social-media-post-design",
    number: "00",
    kind: "client",
    service: "Social Media Design",
    title: "Multi-Brand Social Media Posts — Facebook & Seasonal Campaigns",
    category: "Social Media Design",
    priority: "medium",
    client: "Multiple brands",
    summary: "Seasonal and promotional Facebook posts for multiple brands.",
    description:
      "Engaging Facebook posts for multiple brands, covering seasonal promotions, Eid Mubarak greetings, Ramadan campaigns, Coming Soon announcements and other promotional content — with a focus on brand consistency, creative visuals and audience engagement.",
    features: ["Eid & seasonal greetings", "Jumma posts", "Coming Soon announcements", "Brand covers & logos", "Consistent brand presentation"],
    pipeline: ["Seasonal Posts", "Announcements", "Brand Visuals"],
    tech: ["Social Media Design", "Facebook Post Design", "Graphic Design", "Digital Marketing"],
    theme: "navy",
    sourceFolder: "Fb post",
    cover: pimg("Fb post", "Eid-Ul-Adha.jpg.jpeg", "Eid-ul-Adha greeting", "Multiple brands", 1080, 1080),
    images: [
      pimg("Fb post", "Eid-Ul-Adha.jpg.jpeg", "Eid-ul-Adha greeting", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Hajj-Mubarak -1.jpg.jpeg", "Hajj Mubarak post", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Chand-Raat-1.jpg.jpeg", "Chand Raat post", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Zil-Haj.jpg.jpeg", "Zil Hajj post", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Al-Raheem.jpg.jpeg", "Zil Hajj post — Al-Rahim Group", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Jumma-Mubarak.jpg.jpeg", "Jumma Mubarak post", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Jumma-Post-Al-Madina.jpg.jpeg", "Jumma post — Al-Madina", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Jumma-Post-D.jpg.jpeg", "Jumma post — Al-Rahim Group", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Jumma-Post-Design.jpg.jpeg", "Jumma post design", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Jumma.jpg.jpeg", "Jumma post", "Multiple brands", 1080, 1080),
      pimg("Fb post", "10th-Muharrum.jpg.jpeg", "10th Muharram post", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Muharrum-Post-Design.jpg.jpeg", "Muharram post", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Muharrum-Post-Design-1.jpg.jpeg", "Muharram post (version 2)", "Multiple brands", 1080, 1080),
      pimg("Fb post", "Kuch-New-Araha-Hai.jpg.jpeg", "Coming Soon announcement", "Multiple brands", 1279, 1600),
      pimg("Fb post", "FB Post Design.jpg.jpeg", "Nurse hiring post", "Multiple brands", 3000, 2000),
      pimg("Fb post", "388.jpg.jpeg", "Nurse hiring post — Facebook mockup", "Multiple brands", 4000, 4000),
      pimg("Fb post", "738.jpg.jpeg", "Nurse hiring post — mockup", "Multiple brands", 3188, 2166),
      pimg("Fb post", "0f24fd146059793.62a99842a7659.jpg.jpeg", "High Life Tours — logo", "Multiple brands", 837, 834),
      pimg("Fb post", "29dd9f146059793.62a99842a657d.jpg.jpeg", "High Life Tours — cover", "Multiple brands", 1400, 545),
      pimg("Fb post", "bfca62146059793.62a99842a8af0.jpg.jpeg", "High Life Tours — cover (version 2)", "Multiple brands", 1400, 545),
    ],
  },
  {
    id: "ng-organics-hair-care-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "NG Organics — Hair Oil & Cleansing Gel Packaging",
    category: "Packaging Design · Personal Care",
    priority: "medium",
    client: "NG Organics",
    summary: "Distinct packaging for a hair oil bottle and a cleansing gel tube.",
    description:
      "Packaging for NG Organics' hair oil bottle and cleansing gel tube, creating distinct product visuals with clean label layouts, balanced typography and consistent brand presentation for the personal care range.",
    features: ["Hair oil bottle label", "Cleansing gel tube", "Consistent brand presentation"],
    pipeline: ["Hair Oil", "Cleansing Gel"],
    tech: ["Packaging Design", "Cosmetic Packaging", "Label Design"],
    theme: "white",
    sourceFolder: "Cosmetics_NG organics",
    cover: pimg("Cosmetics_NG organics", "NG Organic Hair Oil Bottle packing.jpg.jpeg", "Hair oil bottle packaging", "NG Organics", 3500, 2300),
    images: [
      pimg("Cosmetics_NG organics", "NG Organic Hair Oil Bottle packing.jpg.jpeg", "Hair oil bottle packaging", "NG Organics", 3500, 2300),
      pimg("Cosmetics_NG organics", "NG Organics Cosmetic Tube Mockup 05.jpg.jpeg", "Cleansing gel tube", "NG Organics", 2569, 2160),
    ],
  },
  {
    id: "taheen-diet-atta-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Taheen Diet — Multigrain Atta Packaging",
    category: "Packaging Design · Food",
    priority: "medium",
    client: "Taheen Diet",
    summary: "Healthy-food packaging for a multigrain flour brand.",
    description:
      "Packaging for Taheen Diet's Multigrain Atta, featuring a clean and appealing design with clear product information, organised typography and a distinctive visual presentation for the healthy food market.",
    features: ["Front pack design", "Back pack information panel", "Clear product information"],
    pipeline: ["Front Pack", "Back Pack"],
    tech: ["Food Packaging Design", "Product Branding", "Label Design", "Graphic Design"],
    theme: "red",
    sourceFolder: "Medicalfood grain",
    cover: pimg("Medicalfood grain", "9f3032146060659.63a99fa52a154.jpg.jpeg", "Atta bag — front", "Taheen Diet", 1400, 933),
    images: [
      pimg("Medicalfood grain", "71dffc146060659.63a9a135141fd.jpg.jpeg", "Atta bag — back", "Taheen Diet", 1400, 933),
      pimg("Medicalfood grain", "9f3032146060659.63a99fa52a154.jpg.jpeg", "Atta bag — front", "Taheen Diet", 1400, 933),
    ],
  },
  {
    id: "ameer-adnan-pharmaceuticals-logo",
    number: "00",
    kind: "client",
    service: "Logo Design",
    title: "Ameer & Adnan Pharmaceuticals — Corporate Logo",
    category: "Logo Design · Healthcare",
    priority: "medium",
    client: "Ameer & Adnan Pharmaceuticals",
    summary: "A trustworthy corporate logo for a pharmaceutical company.",
    description:
      "A professional corporate logo for Ameer & Adnan Pharmaceuticals, a pharmaceutical company — a distinctive brand identity that communicates professionalism, trust and credibility within the healthcare industry.",
    features: ["Corporate logo", "Healthcare brand identity"],
    pipeline: ["Logo", "Brand Identity"],
    tech: ["Logo Design", "Brand Identity", "Adobe Illustrator", "Graphic Design"],
    theme: "white",
    sourceFolder: "LogoAmeer. Adnan",
    cover: pimg("LogoAmeer. Adnan", "11.jpg.jpeg", "Corporate logo presentation", "Ameer & Adnan Pharmaceuticals", 3000, 2250),
    images: [
      pimg("LogoAmeer. Adnan", "11.jpg.jpeg", "Corporate logo presentation", "Ameer & Adnan Pharmaceuticals", 3000, 2250),
    ],
  },
  {
    id: "kids-school-accessories-design",
    number: "00",
    kind: "client",
    service: "Product Design",
    title: "Kids' School Accessories — Superhero Theme Designs",
    category: "Product Design · Kids' Accessories",
    priority: "medium",
    client: "Kids' school accessories",
    summary: "Iron Man and Hulk-inspired backpacks, pencil boxes and drawstring bags.",
    description:
      "A creative collection of kids' school accessories featuring Iron Man and Hulk-inspired themes. The project includes school backpacks, colouring pencil boxes and drawstring rope bags, combining playful character-based visuals with eye-catching product designs.",
    features: ["School backpack", "Colouring pencil boxes", "Drawstring rope bags", "Playful themed visuals"],
    pipeline: ["Backpacks", "Pencil Boxes", "Drawstring Bags"],
    tech: ["Product Design", "Kids' Accessories Design", "Packaging Design", "Graphic Design"],
    theme: "red",
    sourceFolder: "School bags",
    cover: pimg("School bags", "Free School Bag Mockup PSD Template.jpg.jpeg", "School backpack", "Kids' school accessories", 2000, 2000),
    images: [
      pimg("School bags", "Free School Bag Mockup PSD Template.jpg.jpeg", "School backpack", "Kids' school accessories", 2000, 2000),
      pimg("School bags", "Drawstring Bag Mockup Free PSD.jpg.jpeg", "Drawstring bag — green theme", "Kids' school accessories", 3300, 2200),
      pimg("School bags", "Drawstring_Bag_MockupsForFree.jpg.jpeg", "Drawstring bag — red & gold theme", "Kids' school accessories", 1689, 1098),
      pimg("School bags", "Free Pencil Box Packaging Mockup Hulk.jpg.jpeg", "Pencil box packaging — green theme", "Kids' school accessories", 5000, 3750),
      pimg("School bags", "Free Pencil Box Packaging Mockup.jpg.jpeg", "Pencil box packaging — red & gold theme", "Kids' school accessories", 5000, 3750),
      pimg("School bags", "ORH7X21 copy.jpg.jpeg", "Backpack — red & gold theme", "Kids' school accessories", 4050, 2700),
    ],
  },
  {
    id: "ng-organics-logo",
    number: "00",
    kind: "client",
    service: "Logo Design",
    title: "NG Organics — Organic Skincare Brand Logo",
    category: "Logo Design · Skincare",
    priority: "medium",
    client: "NG Organics",
    summary: "A clean, recognisable logo for a natural skincare brand.",
    description:
      "A brand logo for NG Organics, creating a clean and recognisable visual identity that reflects the brand's natural skincare and personal care product range.",
    features: ["Brand logo", "Natural skincare identity"],
    pipeline: ["Logo", "Brand Identity"],
    tech: ["Logo Design", "Brand Identity", "Adobe Illustrator", "Graphic Design"],
    theme: "navy",
    sourceFolder: "LogoNg organics",
    cover: pimg("LogoNg organics", "99.jpg.jpeg", "Logo presentation", "NG Organics", 3000, 2000),
    images: [
      pimg("LogoNg organics", "99.jpg.jpeg", "Logo presentation", "NG Organics", 3000, 2000),
    ],
  },
  {
    id: "puritan-face-wash-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Puritan by Lura — Anti-Acne Face Wash Packaging",
    category: "Packaging Design · Skincare",
    priority: "medium",
    client: "Puritan by Lura",
    summary: "Clean pump-bottle packaging for an anti-acne face wash.",
    description:
      "Packaging for Puritan's Anti-Acne Face Wash in a pump bottle format, focusing on a clean skincare aesthetic, clear product labelling and a professional design that reflects the brand's identity.",
    features: ["Pump bottle label", "Clear product labelling"],
    pipeline: ["Pump Bottle"],
    tech: ["Cosmetic Packaging", "Product Label Design", "Packaging Design"],
    theme: "white",
    sourceFolder: "Cosmetics_puritam",
    cover: pimg("Cosmetics_puritam", "Puritan Anit-Acne-Face-Wash-1.jpg.jpeg", "Anti-acne face wash — product leaflet", "Puritan by Lura", 4000, 3200),
    images: [
      pimg("Cosmetics_puritam", "Puritan Anit-Acne-Face-Wash-1.jpg.jpeg", "Anti-acne face wash — product leaflet", "Puritan by Lura", 4000, 3200),
    ],
  },
  {
    id: "luvia-glycerine-packaging",
    number: "00",
    kind: "client",
    service: "Packaging Design",
    title: "Luvia — Glycerine Bottle Packaging",
    category: "Packaging Design · Personal Care",
    priority: "medium",
    client: "Luvia",
    summary: "A clean, practical label design for a glycerine bottle.",
    description:
      "Packaging for Luvia Glycerine, focusing on a clean product presentation, clear label layout and professional typography — a practical and appealing design suited to the skincare and personal care market.",
    features: ["Bottle label design", "Clear label layout"],
    pipeline: ["Bottle Label"],
    tech: ["Packaging Design", "Label Design", "Graphic Design"],
    theme: "white",
    sourceFolder: "Cosmetics_luvia",
    cover: pimg("Cosmetics_luvia", "Luvia Glaycerene.jpg.jpeg", "Glycerine bottle packaging", "Luvia", 5460, 3642),
    images: [
      pimg("Cosmetics_luvia", "Luvia Glaycerene.jpg.jpeg", "Glycerine bottle packaging", "Luvia", 5460, 3642),
    ],
  },
];

/* ─────────────────── Live websites (Projects page only) ─────────────────── */

const liveSite = (id: string, title: string, url: string, theme: Project["theme"]): Project => ({
  id,
  number: "00",
  kind: "client",
  title,
  category: "Live website",
  priority: "medium",
  summary: "",
  description: "",
  features: [],
  pipeline: [],
  tech: [],
  visual: "site",
  theme,
  service: "Website",
  externalUrl: url,
});

export const externalProjects: Project[] = [
  liveSite("developer-portfolio", "Developer Portfolio", "https://uzairthedeveloper.netlify.app/", "navy"),
  liveSite("brothers-bearing", "Brothers Bearing", "https://brothersbearing.com/", "blue"),
];

/** Places the live websites right after the client UI/UX website projects. */
export function withExternal(list: Project[]): Project[] {
  const rest = list.filter((p) => !externalProjects.some((e) => e.id === p.id));
  let at = -1;
  rest.forEach((p, i) => {
    if (p.kind === "client" && (!p.service || p.service === "UI/UX Design")) at = i;
  });
  const out = [...rest];
  out.splice(at + 1, 0, ...externalProjects);
  return out;
}

/* ───────────────────────── Display orders ───────────────────────── */

export const renumber = (list: Project[]): Project[] => list.map((p, i) => ({ ...p, number: String(i + 1).padStart(2, "0") }));

/** Client → GitHub → Client → GitHub … then the remaining projects of whichever list is longer. */
export function interleave(a: Project[], b: Project[]): Project[] {
  const out: Project[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i]) out.push(a[i]);
    if (b[i]) out.push(b[i]);
  }
  return out;
}

/**
 * Spread the shorter list evenly through the longer one, starting with `a`:
 * with 25 client and 7 GitHub projects a GitHub project appears roughly every 3–4 client projects.
 */
export function distribute(a: Project[], b: Project[]): Project[] {
  if (!b.length) return [...a];
  const out: Project[] = [];
  let j = 0;
  a.forEach((item, i) => {
    out.push(item);
    while (j < b.length && j < Math.ceil(((i + 1) * b.length) / a.length)) out.push(b[j++]);
  });
  while (j < b.length) out.push(b[j++]);
  return out;
}

/** Homepage deck: Client 1–4, then GitHub 1–7. (Unchanged — the portfolio-only projects are NOT added here.) */
export const homeProjects: Project[] = renumber([...clientProjects, ...githubProjects]);
/** Projects page: every client portfolio project, with the GitHub projects mixed throughout. */
export const portfolioProjects: Project[] = renumber(withExternal(distribute([...clientProjects, ...portfolioOnlyProjects], githubProjects)));
/** Kept for backwards compatibility — same as the homepage order. */
export const projects: Project[] = homeProjects;

export const allProjects: Project[] = [...clientProjects, ...portfolioOnlyProjects, ...githubProjects];
export const getProject = (id: string) => allProjects.find((p) => p.id === id);
