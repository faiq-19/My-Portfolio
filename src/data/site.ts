// Everything on the site comes from this file. Edit text here, not in the components.

export const profile = {
  name: "Muhammad Faiq",
  initials: "MF",
  title: "Full Stack Engineer · AI & Backend Systems.",
  role: "Engineer @",
  company: "Nextcodes",
  location: "Karachi, Pakistan",
  timeZone: "Asia/Karachi",
  timeZoneLabel: "PKT, UTC+5",
  degree: "B.Sc. CS, FAST-NUCES",
  email: "muhammad.faiq.3.2004@gmail.com",
  openToWork: true,
  openToWorkText: "Open to new roles",
  // Your photo lives at public/avatar.jpg. If it is missing, the site shows your initials.
  avatar: "/avatar.jpg",
  resume: "/Muhammad_Faiq_Resume.pdf",
  github: "https://github.com/faiq-19",
  githubUser: "faiq-19",
  linkedin: "https://www.linkedin.com/in/muhammad-faiq-2461a9247",
};

// GitHub graph section:
//   "sample" = a generated, filled pattern with a small "sample activity" caption
//   "file"   = your own numbers from public/contributions.json, e.g. [{"date":"2026-01-01","level":2}, ...] (levels 0-4)
//   "real"   = your live public graph for githubUser below
//   "off"    = hide the section
export const githubGraph: "sample" | "file" | "real" | "off" = "sample";
export const githubGraphCaption = "Sample activity. My day-to-day work lives in private company repositories.";

export const about = [
  "Full stack engineer focused on AI and backend systems, with 2.5 years shipping production software.",
  "I build LLM agents, event-driven backends and workflow automation with Next.js, Supabase, n8n, Redis, GCP Pub/Sub and AWS Lambda.",
  "I care about latency, reliability and safe AI in production: hallucination checks, prompt-injection guards and rate limits.",
];

export const impact = [
  { value: "70%", label: "lower LLM serving cost" },
  { value: "2,500+", label: "reviews routed a day" },
  { value: "400 ms", label: "voice agent latency" },
  { value: "1,000+", label: "dealerships served" },
];

export const work = [
  {
    title: "RAG platform",
    text: "Redesigned query decomposition, tool routing and caching for a platform with 1,000+ active users. LLM serving cost down 70%.",
  },
  {
    title: "Review pipeline",
    text: "GCP Pub/Sub, Gmail API and n8n pipeline routing 2,500+ Google Business Profile reviews a day for 1,000+ dealerships, with thread-aware LLM replies.",
  },
  {
    title: "Voice AI",
    text: "Outbound calling on Twilio, Vapi and n8n handling 100+ calls a day, plus a Next.js real-time voice agent at 400 ms end-to-end latency.",
  },
  {
    title: "Text-to-SQL chatbot",
    text: "An n8n orchestrator agent that calls a SQL sub-workflow as a tool, runs the query and answers in plain language. I built its chat UI too.",
  },
  {
    title: "QuickBooks invoicing",
    text: "Next.js and Supabase app syncing bookings to QuickBooks Online through Nango and Trigger.dev, with approvals and WordPress single sign-on.",
  },
];

export const projects = [
  {
    title: "Creamy Creations",
    text: "Mobile-first cake storefront and 13-section admin for a Karachi bakery. 29-table Postgres schema with row-level security, tested with Vitest and Playwright.",
    tags: "Next.js · Supabase",
    href: "https://github.com/faiq-19/creamy-creations",
  },
  {
    title: "Truckload Rate Forecasting",
    text: "Freight pricing model on 48,000 US truckload shipments using recency-weighted Huber regression. $102 MAE, 4.4% MAPE, R² 0.83.",
    tags: "Python · scikit-learn",
    href: "https://github.com/faiq-19/truckload-rate-forecasting",
  },
  {
    title: "Vapi Patient Registration",
    text: "Voice agent that registers patients over the phone, with a Next.js API, Supabase records and a live dashboard.",
    tags: "TypeScript · Vapi",
    href: "https://github.com/faiq-19/vapi-patient-registration",
    live: "https://vapi-patient-registration.vercel.app",
  },
  {
    title: "Speaker Recognition",
    text: "Identifies who is speaking from voice recordings, using librosa audio features and a Keras neural network.",
    tags: "Python · Keras",
    href: "https://github.com/faiq-19/Speaker-Recognition",
  },
];

export const stack = [
  { group: "01 Languages", items: ["Python", "TypeScript", "JavaScript", "C#", "SQL"] },
  { group: "02 AI & ML", items: ["OpenAI API", "LLM agents", "RAG", "text-to-SQL", "scikit-learn", "pandas", "Vapi", "ElevenLabs", "n8n"] },
  { group: "03 Web & Backend", items: ["React", "Next.js", "Tailwind CSS", "REST APIs", "Redis", "event-driven systems", "SSO"] },
  { group: "04 Cloud & Data", items: ["AWS Lambda", "GCP Pub/Sub", "Vercel", "Supabase", "PostgreSQL", "MySQL", "GitHub Actions"] },
  { group: "05 Testing & APIs", items: ["Vitest", "Playwright", "pytest", "QuickBooks API", "Twilio", "Gmail API", "Nango"] },
];

export const experience = [
  {
    company: "Nextcodes",
    letter: "N",
    role: "Full Stack Software Engineer, AI & Backend Systems",
    period: "06.2024 — Present · Karachi, onsite",
    current: true,
  },
  {
    company: "Algorithmics",
    letter: "A",
    role: "Programming & Unity Instructor",
    period: "03.2024 — 10.2026 · Hybrid",
    current: false,
  },
];

export const education = {
  school: "FAST-NUCES, Karachi",
  letter: "F",
  degree: "B.Sc. in Computer Science",
  period: "Graduated 03.2025",
};

// Answers for the "Ask about Faiq" chat. It matches keywords; no AI service or API key needed.
export const faq: { keys: string[]; answer: string }[] = [
  { keys: ["hire", "available", "open", "job", "role", "work with"], answer: "Yes, Faiq is open to new roles. Email muhammad.faiq.3.2004@gmail.com or message him on LinkedIn." },
  { keys: ["rag", "llm", "cost", "ai"], answer: "He redesigned a RAG pipeline's query decomposition, tool routing and caching for 1,000+ users and cut LLM serving cost by 70%." },
  { keys: ["voice", "call", "vapi", "twilio", "latency"], answer: "He built outbound calling on Twilio, Vapi and n8n (100+ calls a day) and a real-time voice agent with 400 ms end-to-end latency." },
  { keys: ["stack", "tech", "language", "skills", "tools"], answer: "Mostly Python and TypeScript, with Next.js, Supabase, n8n, Redis, GCP Pub/Sub, AWS Lambda and the OpenAI API." },
  { keys: ["experience", "years", "nextcodes"], answer: "About 2.5 years. He has been a full stack engineer on AI and backend systems at Nextcodes since June 2024." },
  { keys: ["education", "degree", "university", "fast"], answer: "B.Sc. in Computer Science from FAST-NUCES Karachi, graduated March 2025." },
  { keys: ["project", "github", "code"], answer: "See Creamy Creations (Next.js + Supabase) and Truckload Rate Forecasting (scikit-learn) on his GitHub, github.com/faiq-19." },
  { keys: ["resume", "cv"], answer: "His resume is one click away: the Resume button at the top of the page." },
  { keys: ["where", "location", "remote", "karachi"], answer: "He's based in Karachi, Pakistan (UTC+5)." },
];
