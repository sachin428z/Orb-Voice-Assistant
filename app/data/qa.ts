import type { QA } from "@/types/qa";

export const qaList: QA[] = [
  // --- Generic / Greeting Intents ---
  {
    question: "hello",
    answer: "Hello, how can I help you?",
    keywords: ["hello", "hi", "hey", "greetings", "yo", "sup", "morning", "afternoon", "evening", "gday", "welcome"]
  },
  {
    question: "what is your name",
    answer: "I'm Orb. I'm here to help answer questions, share information, and assist with whatever you need. What can I help you with today?",
    keywords: ["name", "who", "called", "identity", "yourself", "title", "nickname"]
  },
  {
    question: "who created you",
    answer: "I was created for this project.",
    keywords: ["creator", "created", "made", "built", "maker", "developer", "author", "parents", "born", "originated", "design", "designed", "programmer"]
  },

  // --- Rubenius Company Profile ---
  {
    question: "what is rubenius",
    answer: "Rubenius is an Experiential Design firm that designs experience centers, innovation labs, and immersive environments combining strategy, technology, storytelling, and spatial design to create measurable business impact.",
    keywords: ["rubenius", "company", "firm", "business", "agency", "what is", "about"]
  },
  {
    question: "when was rubenius founded",
    answer: "Rubenius was founded in 2005 and has been in business for over 20 years.",
    keywords: ["founded", "year", "start", "started", "established", "history", "years", "business"]
  },
  {
    question: "where is rubenius located",
    answer: "Rubenius is headquartered in Bengaluru, India. As a virtual assistant, I don't have a physical location, but if you need office details, that's where we are based.",
    keywords: ["located", "location", "office", "headquarters", "hq", "bengaluru", "bangalore", "india", "place", "address"]
  },
  {
    question: "what is the tagline of rubenius",
    answer: "The tagline of Rubenius is 'Brand Equity, Experienced'.",
    keywords: ["tagline", "slogan", "motto"]
  },
  {
    question: "how many projects has rubenius completed",
    answer: "Rubenius has completed over 330 projects, transforming spaces into performance-driven business assets.",
    keywords: ["projects", "completed", "done", "delivered", "experience", "portfolio", "track", "record"]
  },
  {
    question: "what is the team size of rubenius",
    answer: "Rubenius has a dedicated team of over 24 professionals specializing in experiential design, spatial design, strategy, and technology architecture.",
    keywords: ["team", "size", "people", "employees", "staff", "designers", "members"]
  },

  // --- Rubenius Services & Specializations ---
  {
    question: "what are your services",
    answer: "Rubenius offers a complete suite of services including Design & Build (end-to-end design and execution), Detail & Build (execution of external designs), Workplace Consultancy (strategy & planning), Furniture Solutions (procurement & installation), Refurbishment, and Aftercare support.",
    keywords: ["services", "service", "do", "help", "offer", "capabilities", "skills", "abilities", "work", "job", "tasks", "purpose", "utility", "consultancy", "furniture", "refurbishment", "aftercare"]
  },
  {
    question: "what is your core expertise",
    answer: "Our core expertise spans Experience Center Design, Innovation Lab Design, Digital Experience Design, Interactive Installations, Immersive Technology, Corporate Interior Design, Spatial Storytelling, Brand Experience Design, and Workplace Transformation.",
    keywords: ["expertise", "specialize", "specialization", "expert", "skills", "focus", "core"]
  },
  {
    question: "what kind of projects do you do",
    answer: "We deliver a variety of projects including Experience Centers, Innovation Labs, Corporate Workspaces, Customer Experience Centers, Immersive Environments, Technology Demonstration Centers, Learning Centers, and Interactive Showrooms.",
    keywords: ["projects", "types", "kinds", "workspaces", "retail", "showrooms", "spaces"]
  },

  // --- REDS (Rubenius Experiential Design System) ---
  {
    question: "what is reds",
    answer: "REDS (Rubenius Experiential Design System) is our performance-driven framework that aligns strategy, storytelling, psychology, technology, craft, and performance to transform physical spaces into measurable business assets that generate brand equity and ROI.",
    keywords: ["reds", "system", "framework", "methodology", "experiential", "design system"]
  },
  {
    question: "what are the pillars of reds",
    answer: "The six key pillars of REDS are Strategy, Storytelling, Technology, Craft, Psychology, and Performance.",
    keywords: ["pillars", "reds pillars", "elements", "principles", "foundations"]
  },
  {
    question: "what is the reds delivery loop",
    answer: "The REDS delivery loop consists of four key phases: Decode, Design, Develop, and Deploy.",
    keywords: ["loop", "delivery", "process", "phases", "decode", "develop", "deploy", "method", "steps"]
  },

  // --- Design Philosophy & Wellbeing ---
  {
    question: "what is your design philosophy",
    answer: "Our philosophy is 'Interior Wellbeing', focused on four pillars: Wellbeing, Sustainability, Design, and Technology. Our mission is to create spaces where people thrive while supporting business performance.",
    keywords: ["philosophy", "wellbeing", "mission", "sustainability", "concept", "approach"]
  },

  // --- Clients & Value Proposition ---
  {
    question: "who are your ideal clients",
    answer: "Our ideal clients include Technology Companies, Manufacturing Companies, Enterprise Organizations, Educational Institutions, Government Organizations, Global Brands, and any innovation-focused business.",
    keywords: ["clients", "customers", "target", "ideal", "industries", "who do you work with", "partners"]
  },
  {
    question: "what is your value proposition",
    answer: "Rubenius transforms physical spaces into business assets, measures spatial performance, creates memorable brand experiences, aligns design with business objectives, and integrates technology with purpose to support an innovation culture.",
    keywords: ["value", "proposition", "benefit", "why", "choose", "advantage", "impact", "roi"]
  },

  // --- Leadership ---
  {
    question: "who is the leadership team",
    answer: "Our leadership team consists of Rajesh Kumar Das (Chief Experience Officer), Nebin Asharaf (Chief Experience Strategist), and Ashok K Das (Technology Architect Director).",
    keywords: ["leadership", "leaders", "founders", "management", "who is in charge", "executive", "team", "boss"]
  },
  {
    question: "who is rajesh kumar das",
    answer: "Rajesh Kumar Das is the Chief Experience Officer at Rubenius, leading our overall experiential design vision.",
    keywords: ["rajesh", "das", "cxo", "chief experience officer"]
  },
  {
    question: "who is nebin asharaf",
    answer: "Nebin Asharaf is the Chief Experience Strategist at Rubenius, driving experiential and brand strategies.",
    keywords: ["nebin", "asharaf", "strategist", "chief experience strategist"]
  },
  {
    question: "who is ashok k das",
    answer: "Ashok K Das is the Technology Architect Director at Rubenius, leading technology integration and architectural planning.",
    keywords: ["ashok", "technology director", "technology architect"]
  },

  // --- Awards ---
  {
    question: "what awards has rubenius won",
    answer: "Rubenius has won prestigious awards including FOAID 2025 (On Going Project), Spaceiux 2024 (Shopping Space), Design Milestone 2024 (Innovative Technology Integration), FOAID Bronze 2024, Architect & Interiors India 2023 (Future Design), and IGEN 2023 (Top 40 Best Designers).",
    keywords: ["awards", "won", "recognition", "reward", "achievements", "foaid", "spaceiux", "igen", "milestone", "best designer"]
  },

  // --- FAQ Questions ---
  {
    question: "how is rubenius different from traditional interior design firms",
    answer: "Unlike traditional design firms that focus primarily on aesthetics, Rubenius focuses on performance-driven experiential design that influences behavior, improves engagement, and delivers measurable business outcomes and ROI.",
    keywords: ["different", "difference", "traditional", "interior design", "unique", "why rubenius", "better"]
  },
  {
    question: "what is an experience center",
    answer: "An experience center is an immersive, interactive environment designed to communicate capability, products, services, innovation, and brand value to visitors, customers, and partners in an impactful way.",
    keywords: ["experience center", "what is an experience center", "immersive environment", "interactive"]
  },
  {
    question: "can rubenius handle both design and execution",
    answer: "Yes, Rubenius is a full-service agency providing end-to-end Design & Build services, from conceptual strategy all the way to complete project execution and aftercare.",
    keywords: ["execution", "build", "design and build", "end to end", "construct", "deliver", "full service"]
  },
  {
    question: "does rubenius work outside bangalore",
    answer: "Yes, Rubenius is headquartered in Bangalore, but we deliver projects across India and have strategic global partnerships to execute works worldwide.",
    keywords: ["bangalore", "outside", "pan india", "global", "location", "delivers", "other cities", "services outside"]
  }
];
