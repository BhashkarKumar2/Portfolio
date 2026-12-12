// Central content source — mirrors the resume (Agentic_Resume.pdf).

export const profile = {
  name: "Bhashkar Kumar",
  role: "AI Engineer",
  tagline: "I build AI agents that ship to production",
  location: "New Delhi, India",
  status: "Open to opportunities",
  email: "bhashkarkumar2063@gmail.com",
  phone: "+91 8188946300",
  resume: "/resume.pdf",
  intro:
    "Associate Engineer at IndiaMART, where my conversational agent lifted BuyLead relevancy by 75% for 1,000 sellers. Previously SDE Intern at Expedia Group. DTU Computer Engineering '26 · LeetCode Knight.",
  about:
    "I'm a 2026 B.Tech Computer Engineering graduate from Delhi Technological University who enjoys turning hard problems into clean, reliable software. Today I build conversational AI agents at IndiaMART. My work spans production backends in Java/Spring Boot, full-stack products with React and Node.js, modular agent runtimes built on LangGraph and LangChain, and small AI tools that run themselves — from LLM-powered lead triage to a daily job-matching agent. I care about correctness, thoughtful architecture, and shipping things that hold up under real load.",
  socials: {
    github: "https://github.com/BhashkarKumar2",
    linkedin: "https://www.linkedin.com/in/bhashkar-kumar-351a77257/",
    leetcode: "https://leetcode.com/u/Bhashkar_Kumar/",
    codeforces: "https://codeforces.com/profile/bhashkarkumar2063/",
  },
};

export const stats = [
  { value: 75, suffix: "%", label: "BuyLead relevancy lift @ IndiaMART" },
  { value: 23, label: "Enterprise tools in my agent runtime" },
  { value: 1892, label: "LeetCode peak (Knight)" },
  { value: 1400, suffix: "+", label: "LeetCode problems solved" },
];

export const experience = [
  {
    company: "IndiaMART",
    role: "Associate Engineer",
    period: "Jul 2026 – Present",
    location: "Noida, India",
    tech: ["Python", "LangGraph", "LLM Agents"],
    points: [
      "Engineered a verification pipeline that measures BuyLead irrelevancy before and after agent execution, enabling continuous relevancy tracking for 1,000 sellers.",
      "Built a real-time conversational agent that questions sellers, identifies root causes of BuyLead irrelevancy, and autonomously resolves issues, improving BuyLead relevancy by 75%.",
    ],
  },
  {
    company: "IndiaMART",
    role: "Software Development Engineering Intern · Agentic Ticket Resolution",
    period: "Jan 2026 – Jun 2026",
    location: "Noida, India",
    tech: ["Python", "FastAPI", "LangGraph", "LangChain", "DeepSeek"],
    points: [
      "Architected a modular agent runtime separating orchestration, domain skills, tool semantics, and safety policies, with progressive context loading across 23 enterprise tools.",
      "Built request-isolated execution using LangGraph memory, virtual filesystems, middleware-managed scratchpads, scoped caches, failure logs, and lifecycle cleanup.",
      "Designed a two-stage inference pipeline: unconstrained tool-driven reasoning followed by function-calling schema repair, deterministic validation, and failure recovery.",
    ],
  },
  {
    company: "Expedia Group",
    role: "Software Development Engineering Intern",
    period: "Jun 2025 – Jul 2025",
    location: "Gurugram, India",
    certificate:
      "https://drive.google.com/file/d/19Vzoy1T4bRWyKt1liBKukqM1AfJIzVCo/view?usp=sharing",
    points: [
      "Developed and deployed robust RESTful APIs using Java and Spring Boot to query large datasets directly from AWS S3, projected to improve data retrieval efficiency by 40%.",
      "Collaborated with Data Engineering teams to design optimized S3 data schemas ensuring scalability for 10M+ records, and partnered with frontend engineers for seamless UI integration.",
      "Followed agile practices and contributed to code reviews that reduced post-deployment bugs by 30%, ensuring consistent software quality.",
    ],
  },
];

export const projects = [
  {
    title: "ChefHub",
    blurb:
      "An AI-powered chef booking platform with a Gemini agent that orchestrates a 6-stage workflow from intent to ranked bookings.",
    tech: ["React", "Node.js", "MongoDB", "Gemini", "Langfuse"],
    image: "/projects/chefhub.png",
    points: [
      "Engineered a Gemini-powered booking agent running a 6-stage workflow — intent extraction, chef search, availability, pricing, menu generation, and draft creation — returning up to 3 ranked chefs.",
      "Implemented 180-day preference memory (capped at 30 notes) and a 4-step human approval gate covering chef, booking, menu, and price before draft creation.",
      "Productionized 10 AI endpoints with a 4-model Gemini fallback chain, prompt-injection detection, PII redaction, schema validation, and Langfuse/OpenTelemetry tracing.",
    ],
    links: {
      demo: "https://chefhub-ochre.vercel.app/",
      github: "https://github.com/BhashkarKumar2/Chefhub",
    },
    featured: true,
  },
  {
    title: "JustUs",
    blurb:
      "A real-time, end-to-end-encrypted chat app with WebRTC calling and built-in Gemini group intelligence.",
    tech: ["React", "Node.js", "Socket.io", "WebRTC", "Electron", "Gemini"],
    image: "/projects/justus.png",
    points: [
      "Built 25 Socket.io handlers for one-to-one and group chat across 7 message types, with sync, reactions, and WebRTC; added Curve25519 / XSalsa20-Poly1305 E2EE and 30-msg/min limits.",
      "Added Gemini group AI for summaries (200 messages) and Q&A/actions (100-message context), plus 4-tier translation backed by a 1,000-entry cache.",
      "Shipped a Windows desktop app (Electron) and live location sharing — one-off pins or live tracking for 15 min / 1 h / 8 h in DMs and groups.",
    ],
    links: {
      demo: "https://just-us-liard.vercel.app/",
      github: "https://github.com/BhashkarKumar2/JustUs",
    },
    featured: true,
  },
  {
    title: "IndiaMART Enquiry Triage",
    blurb:
      "An AI router that sorts incoming IndiaMART buyer enquiries into junk, routine, and hot leads, and drafts the right reply for each.",
    image: "/projects/indiamart-triage.png",
    imageTopLeft: true,
    tech: ["Node.js", "Jev (TypeSafe AI)", "Groq", "LLM"],
    points: [
      "Uses a typed decision model to score every lead in one call (intent, genuineness, deal size, urgency) in ~300 ms, routing it to discard, a template reply, or an AI-drafted reply.",
      "Reads leads in IndiaMART's Pull API format, with a keyword fallback when no model key is set and a dashboard for reviewing the routed queue.",
    ],
    links: {
      github: "https://github.com/BhashkarKumar2/indiamart-enquiry-triage",
    },
  },
  {
    title: "Job Radar",
    blurb:
      "A zero-cost agent that hunts for matching jobs every morning and sends the best ones to Telegram.",
    image: "/projects/job-radar.png",
    imageTopLeft: true,
    tech: ["Python", "Claude", "GitHub Actions", "Telegram Bot API"],
    points: [
      "Runs daily on GitHub Actions: pulls fresh listings from the JSearch API, has Claude score each one against my profile, and filters by salary and seniority.",
      "De-duplicates across runs with committed state, writes a daily report, and pushes the top matches to a Telegram bot — all inside free-tier limits.",
    ],
    links: {},
  },
  {
    title: "DSA Practice Lab",
    blurb:
      "An interview-practice tool: paste a problem and one sample test, and it builds a full test suite for you.",
    image: "/projects/dsa-practice.png",
    imageTopLeft: true,
    tech: ["Node.js", "Python", "Claude", "Monaco Editor"],
    points: [
      "Has an LLM write a brute-force reference and a random-input generator, checks the reference against the official sample, and labels new test cases with it.",
      "Browser editor with run and stress-test modes; every mismatch found in stress testing is saved as a new test case. Solutions run in sandboxed, time-limited child processes.",
    ],
    links: {},
  },
  {
    title: "Reel Stickers",
    blurb:
      "Turns an Instagram reel or video into ready-to-import WhatsApp and Telegram sticker packs.",
    image: "/projects/reel-stickers.png",
    imageTopLeft: true,
    tech: ["React", "Python", "Computer Vision", "Vercel", "Render"],
    points: [
      "Samples frames, detects people and pets, and shortlists the sharpest non-duplicate shots for you to pick from.",
      "Cuts out the picks and renders 512 px stickers in each platform's format (.webp for WhatsApp, .png for Telegram).",
    ],
    links: {
      demo: "https://reel-stickers.vercel.app",
    },
  },
];

export const skills = [
  { group: "Languages", items: ["C++", "Python", "Java", "JavaScript", "TypeScript", "Go"] },
  {
    group: "Frameworks & Libraries",
    items: ["React.js", "Node.js", "Express.js", "Spring Boot", "FastAPI", "Socket.io", "Electron", "NumPy"],
  },
  {
    group: "Agentic AI",
    items: ["LangGraph", "LangChain", "MCP", "Function calling", "Prompt Engineering", "Gemini", "Claude"],
  },
  {
    group: "Data & Cloud",
    items: ["MongoDB", "AWS S3", "Docker", "GitHub Actions", "Vercel", "Render"],
  },
  {
    group: "Developer & AI Tools",
    items: [
      "Git",
      "VS Code",
      "IntelliJ",
      "Claude Code",
      "Codex",
      "GitHub Copilot",
    ],
  },
  {
    group: "Coursework",
    items: [
      "Data Structures",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Machine Learning",
      "Deep Learning",
    ],
  },
];

export const achievements = [
  {
    title: "LeetCode Knight",
    detail: "Peak rating 1892 across 46 contests · 1,400+ problems solved.",
    href: "https://leetcode.com/u/Bhashkar_Kumar/",
  },
  {
    title: "Codeforces",
    detail: "Max rating 1253 (Pupil).",
    href: "https://codeforces.com/profile/bhashkarkumar2063/",
  },
];

export const education = [
  {
    school: "Delhi Technological University",
    detail: "B.Tech in Computer Engineering · CGPA 8.02/10",
    period: "2022 – 2026",
    place: "New Delhi, India",
  },
  {
    school: "S M Arya Public School",
    detail: "CBSE (Class XII) · 96.2%",
    period: "2022",
    place: "New Delhi, India",
  },
  {
    school: "St. Therese's School",
    detail: "ICSE (Class X) · 92.6%",
    period: "2020",
    place: "Kushinagar, India",
  },
];
