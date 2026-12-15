// All site copy lives here. Every TODO marks placeholder text to replace.

export const site = {
  name: "ArdbergAI",
  domain: "ardbergai.com",
  location: "Hyderabad, India",
  email: "contact@ardbergai.com",
  phone: "+91 91210 97610",
  address: "Phase - Cabin-02, First floor, T-Hub Phase-2, 20, Inorbit Mall Rd, Vittal Rao Nagar, Madhapur, Hyderabad, Telangana 500032",
};

export const about = {
  // TODO: placeholder copy
  title: "Complexity to",
  lead: "connected intelligence.",
  scrollLabel: "Scroll down",
  columns: [
    {
      label: "The possibility",
      title: "Start with the ambition.",
      body: "A bold idea or a stubborn problem, with the answers buried in files and systems.",
    },
    {
      label: "The engineering",
      title: "Connect what matters.",
      body: "We bring the right data, models and software together so they work as one.",
    },
    {
      label: "The reality",
      title: "Put it to work.",
      body: "Your team gets a system it can use, check and build on every day.",
    },
  ],
};

export const hero = {
  badge: "AI & software engineering",
  body: "ArdbergAI designs and builds AI systems that join your data, tools and teams, so better decisions happen sooner.",
  secondaryCta: "See how we work",
  stagesLabel: "From possibility to reality",
  /** Names shown on the 3D network, one set for each of `about.columns`. */
  stageTags: [
    ["Unstructured data", "Data silos", "Legacy APIs", "Batch ETL"],
    ["Data pipelines", "Vector search", "LLM + RAG", "API integration"],
    ["AI agents", "Real-time inference", "MLOps monitoring"],
  ],
};

/** Words used by the pop-up that shows a card up close. */
export const spotlight = {
  cta: "Talk to us about this",
  watch: "See it in action",
  previous: "Previous",
  next: "Next",
  close: "Close",
};

export const intro = {
  eyebrow: "Introducing ArdbergAI",
  // TODO: placeholder copy
  title: "We started in life sciences, where AI has to be right.",
  body: "Today, we bring that same discipline to every industry.",
};

export const aboutArdbergaiDetails = {
  revealLabel: "See how it works",
  why: "AI earns its place only when it holds up in daily work: imperfect data, existing tools, security rules and decisions that cannot wait.",
  heading: "How we work",
  proof: [
    {
      tab: "Evidence",
      title: "Evidence you can trace",
      body: "Our life sciences roots taught us to show where every answer comes from.",
      points: ["Answers linked back to their sources.", "Human review where decisions matter.", "Testing against real examples before release."],
    },
    {
      tab: "Production",
      title: "Engineered for production",
      body: "A prototype proves an idea. We build what has to run every day after it.",
      points: ["Data connections, interfaces and backend services.", "Security and access control planned from the start.", "Monitoring so problems are seen early."],
    },
    {
      tab: "Partnership",
      title: "Built alongside your team",
      body: "Your people know the problem. We bring the engineering and work through it together.",
      points: ["Focused releases instead of one big reveal.", "Clear owners and recorded decisions.", "Documentation and handover your team can use."],
    },
  ],
} as const;

export const approach = {
  eyebrow: "Our approach",
  // TODO: placeholder copy
  title: "From cluster to clarity.",
  // TODO: placeholder copy
  lead: "Your knowledge is spread across files, tools and people. Three clear steps turn it into one system your team can rely on.",
  // Messy starting points, taken from the website-story picture
  cluster: ["Spreadsheets", "Legacy ERP", "Siloed data", "PDF archives", "Disconnected tools"],
  // The building blocks chosen in step two
  solutions: ["Models", "Data", "Software"],
  resultLabel: "One connected system",
  outputLabel: "You get",
  // TODO: placeholder copy; confirm each output matches what is really delivered
  steps: [
    {
      title: "Understand the challenge",
      body: "We agree what success looks like, then map where your data lives and what stands in the way.",
      output: "A clear problem statement and a map of your systems.",
    },
    {
      title: "Match the right solution",
      body: "We choose the use case worth solving first, then fit the models, data and software to it.",
      output: "A focused plan with a defined first release.",
    },
    {
      title: "Connect it into one intelligence",
      body: "We build it, connect it to the tools you already use and put it in your team's hands.",
      output: "A working system your team uses to make decisions.",
    },
  ],
};

export const palette3ApproachDetails = [
  {
    tab: "Understand",
    clickLabel: "See discovery",
    tease: "Start with the problem and where your data sits today.",
    provide: [
      "A goal summary in plain business language.",
      "A map of systems, files, owners and access gaps.",
      "The main risks, dependencies and open decisions.",
    ],
  },
  {
    tab: "Match",
    clickLabel: "See the first release",
    tease: "Pick the use case that is worth solving first.",
    provide: [
      "A recommended first use case with success criteria.",
      "The models, data and software it needs.",
      "Milestones, handover points and acceptance checks.",
    ],
  },
  {
    tab: "Connect",
    clickLabel: "See it working",
    tease: "Everything meets in one system your team can use.",
    provide: [
      "AI-enabled software connected to your existing tools.",
      "User workflows, admin controls and deployment support.",
      "Training notes and a roadmap for what comes next.",
    ],
  },
] as const;

export const offer = {
  eyebrow: "What we offer",
  title: "Three ways to build with us.",
  // TODO: placeholder copy
  items: [
    { title: "We build platforms.", body: "AI and software platforms shaped around the way your business actually works." },
    { title: "We partner with your teams, start to finish.", body: "One team beside yours, from the first conversation to a system in production." },
    { title: "We embed engineers.", body: "Our engineers join your team and take real ownership of the work." },
  ],
};

export const palette3OfferDetails = [
  {
    tab: "Platforms",
    clickLabel: "Explore platforms",
    tease: "For a workflow important enough to deserve its own product.",
    provide: [
      "Product flows, screens, backend services and integrations.",
      "Data preparation, model workflows and evaluation.",
      "Security, monitoring and room to keep improving.",
    ],
    bestFor: "Best for teams that need a product or internal platform built around a core business process.",
  },
  {
    tab: "Partnership",
    clickLabel: "Explore partnership",
    tease: "For a clear challenge that still needs its solution shaped.",
    provide: [
      "Discovery, prototype, build, testing and rollout.",
      "Weekly working sessions with clear decision points.",
      "A launch plan that keeps business, data and engineering aligned.",
    ],
    bestFor: "Best for teams that know the problem and want one partner from idea to production.",
  },
  {
    tab: "Embedded",
    clickLabel: "Explore embedding",
    tease: "For a clear roadmap that needs more engineering capacity.",
    provide: [
      "Engineers who join your sprints, tools and routines.",
      "Ownership across AI, data, frontend, backend or platform work.",
      "Progress updates, code handover and documentation in your workflow.",
    ],
    bestFor: "Best for teams that have direction and need trusted hands to move faster.",
  },
] as const;

const industryTitleLines = ["Specific challenges.", "Connected solutions."] as const;

export const industries = {
  eyebrow: "Industries",
  title: industryTitleLines.join(" "),
  titleLines: industryTitleLines,
  description: "Each industry has its own data, rules and pressures. Pick yours to see where connected intelligence can help.",
  // TODO: validate industry-specific examples against real client work
  items: [
    { title: "Pharmaceuticals", body: "Bring scattered research data and documents together, so teams move from evidence to decisions.", signals: ["Research data", "Documents", "Workflows"] },
    { title: "Advanced Manufacturing", body: "Join production, quality and asset data to catch issues early and improve the process.", signals: ["Production", "Quality", "Assets"] },
    { title: "Financial Services", body: "Put transaction and risk signals in context, so reviews are faster and more consistent.", signals: ["Transactions", "Risk", "Compliance"] },
    { title: "Energy & Utilities", body: "Turn operational data into demand forecasts and maintenance plans you can act on.", signals: ["Demand", "Grid", "Maintenance"] },
    { title: "Healthcare", body: "Give care and operations teams the right information inside the work they already do.", signals: ["Clinical data", "Operations", "Care"] },
    { title: "Retail & Consumer Goods", body: "Read demand and customer signals together to make better stock and experience decisions.", signals: ["Inventory", "Customers", "Demand"] },
    { title: "Logistics & Supply Chain", body: "Connect routing, demand and operations data to spot delays and keep goods moving.", signals: ["Routing", "Demand", "Operations"] },
    { title: "Telecommunications", body: "Turn network signals into earlier fault detection and more reliable service.", signals: ["Networks", "Operations", "Experience"] },
    { title: "Automotive & Mobility", body: "Link vehicle, factory and usage data to guide decisions across the product lifecycle.", signals: ["Vehicle data", "Manufacturing", "Mobility"] },
  ],
  beyond: "A different industry? Tell us the challenge you're working through.",
};

export const palette3IndustryDetails = [
  {
    tease: "Research evidence is everywhere. The useful signal is not.",
    provide: ["Research knowledge graph", "Document intelligence workflow", "Trial and evidence review support"],
    outcome: "Goal: research, regulatory, and commercial teams find trusted evidence faster.",
  },
  {
    tease: "Small production signals often speak before quality issues do.",
    provide: ["Quality signal dashboard", "Process anomaly detection", "Maintenance and inspection workflows"],
    outcome: "Goal: factory teams see production issues earlier and act with better context.",
  },
  {
    tease: "Risk reviews move faster when every signal arrives with context.",
    provide: ["Risk review assistant", "Transaction signal monitoring", "Compliance workflow automation"],
    outcome: "Goal: analysts review cases faster with consistent context and audit trails.",
  },
  {
    tease: "Demand, grid, and maintenance choices get stronger together.",
    provide: ["Demand forecasting view", "Asset maintenance prioritization", "Operational planning cockpit"],
    outcome: "Goal: operations teams plan demand, maintenance, and field work with confidence.",
  },
  {
    tease: "Clinical and operational decisions need one clearer view.",
    provide: ["Clinical workflow assistant", "Operations intelligence dashboard", "Care coordination tooling"],
    outcome: "Goal: care and operations teams get clearer information at the point of decision.",
  },
  {
    tease: "Demand changes quickly. Inventory decisions should keep up.",
    provide: ["Demand intelligence layer", "Inventory planning assistant", "Customer experience insights"],
    outcome: "Goal: teams align stock, demand, and experience decisions in one loop.",
  },
  {
    tease: "The delay is rarely one point. It is the pattern between points.",
    provide: ["Route intelligence cockpit", "Exception management workflow", "Demand and capacity planning"],
    outcome: "Goal: supply chain teams spot bottlenecks and keep movement decisions coordinated.",
  },
  {
    tease: "Network signals become useful when impact is visible.",
    provide: ["Network issue detection", "Service reliability dashboard", "Customer impact prioritization"],
    outcome: "Goal: network teams understand incidents sooner and prioritize work by impact.",
  },
  {
    tease: "Vehicle, factory, and lifecycle data should not live apart.",
    provide: ["Vehicle data intelligence", "Manufacturing quality loop", "Lifecycle analytics workspace"],
    outcome: "Goal: mobility teams connect product, factory, and usage data across the lifecycle.",
  },
] as const;

/** Palette3 blog teasers. TODO: replace with real posts and link them. */
export const blog = {
  eyebrow: "Blog",
  title: "Ideas from our work.",
  status: "Coming soon",
  posts: [
    { topic: "Getting started", title: "How to choose your first AI project", summary: "What makes a problem worth solving first, and how to tell when the data is ready for it." },
    { topic: "Data", title: "Connecting knowledge that lives in many places", summary: "Practical ways to bring files, tools and team know-how into one system people can search." },
    { topic: "Adoption", title: "Building AI your team will actually use", summary: "Why fitting into daily work matters as much as the model behind the answer." },
  ],
};

/** Copy for the Palette3 project sketcher. */
export const sketcher = {
  eyebrow: "Project sketcher",
  title: "Sketch your first project.",
  lead: "Pick your industry and what slows you down. See how a first release could take shape.",
  industryLabel: "Your industry",
  painLabel: "What gets in the way",
  sourcesLabel: "Your sources",
  engineLabel: "What we build",
  resultLabel: "Your team gets",
  planLabel: "A first release could",
  ideasLabel: "Other ideas for",
  note: "An illustration to start a conversation, not a proposal or a quote.",
  cta: "Send us this sketch",
  // TODO: confirm each of these describes work you take on
  pains: [
    {
      label: "Answers are buried in documents",
      name: "A knowledge assistant",
      engine: "Search and understand",
      result: "Answers with sources",
      steps: ["Connect the documents people search by hand today.", "Answer questions and link each answer to its source.", "Let your experts check and correct the results."],
    },
    {
      label: "We spot problems too late",
      name: "An early warning view",
      engine: "Watch and predict",
      result: "Earlier warnings",
      steps: ["Bring the signals you already collect into one place.", "Flag unusual patterns with the context behind them.", "Tune the alerts with the people who act on them."],
    },
    {
      label: "Manual work keeps piling up",
      name: "A connected workflow",
      engine: "Read, check and route",
      result: "Less repetitive work",
      steps: ["Map one repeated task from start to finish.", "Automate the reading, checking and handing over.", "Keep a person in charge of the decisions that matter."],
    },
  ],
} as const;

// TODO: confirm every answer before publishing
export const faq = {
  eyebrow: "Good to ask",
  title: "Questions before we start.",
  lead: "Short, straight answers. If yours is missing, ask us directly.",
  cta: "Ask your question",
  items: [
    { question: "We're not sure where AI fits. Where do we start?", answer: "Start with a problem that keeps coming back. In the first step we agree the goal, look at your data and decide whether AI is the right tool for it." },
    { question: "Does our data need to be clean first?", answer: "No. Finding where your data lives, and what is missing or hard to reach, is part of understanding the challenge." },
    { question: "Will it work with the tools we already use?", answer: "That is the aim. We map your systems early, design the connections around them and tell you where something cannot be connected." },
    { question: "How do you keep answers trustworthy?", answer: "We link answers back to their sources, test against real examples before release and keep human review where decisions matter." },
    { question: "How can we work together?", answer: "We can build a platform for you, partner with your team from start to finish, or embed engineers in your team." },
    { question: "What does our team receive at the end?", answer: "A working system, with documentation and a handover your team can use." },
  ],
} as const;

/** Extra words for the Palette3 closing section. */
export const finale = {
  eyebrow: "Your move",
  promises: ["Start with one problem", "Talk it through in plain language", "Leave with a next step"],
  chat: "Chat with us instead",
  inputLabel: "The problem you want to solve",
  placeholder: "Type the problem that keeps coming back",
  send: "Send us this",
  suggestionsLabel: "Try:",
  /** Short enough to read well when written in light. */
  suggestions: ["Reports take days", "Data is everywhere", "We react too late"],
};

/** Labels for the dots that show where you are on the Palette3 page. */
export const pageRail = [
  { id: "about", label: "Start" },
  { id: "intro", label: "About" },
  { id: "approach", label: "Approach" },
  { id: "offer", label: "Offer" },
  { id: "industries", label: "Industries" },
  { id: "contact", label: "Contact" },
];

export const contact = {
  // TODO: placeholder copy
  title: "Let's build together.",
  body: "Bring us the problem that keeps coming back. We'll help you find a practical first step.",
  cta: "Start a conversation",
};

/** Copy for the Palette3 "Start a conversation" panel. */
export const contactForm = {
  // TODO: placeholder copy
  subject: "New conversation",
  otherIndustry: "Another industry",
  notSure: "Not sure yet",
  challengeHint: "What are you trying to solve? What gets in the way today?",
  note: "This opens a draft in your email app. Nothing is sent until you press send.",
  draftTitle: "Your email is ready to send",
  draftBody: "Check the draft in your email app and press send to reach us.",
  steps: ["Your world", "The challenge", "About you"],
  headings: ["Where are you working?", "What are you trying to solve?", "Where can we reach you?"],
  preview: { title: "Your message so far", industry: "Industry", help: "Together", challenge: "Challenge", from: "From" },
};

/** Copy for the Palette3 guided chat. */
export const contactChat = {
  // TODO: placeholder copy
  launcher: "Chat with us",
  title: "Chat with ArdbergAI",
  subtitle: "Automated questions, not a live agent",
  switchPrompt: "Prefer to chat?",
  greeting: "Hi! A few quick questions and your message will be ready.",
  questions: {
    industry: "Which industry are you in?",
    help: "How would you like to work together?",
    challenge: "What challenge are you working through?",
    name: "What's your name?",
    email: "What's your work email?",
    company: "Which company are you with? (optional)",
  },
  hint: "Type your answer",
  optionalHint: "Type, or press send to skip",
  chooseHint: "Choose an option above",
  skipped: "Skipped",
  summary: "Thanks. Here's your message:",
  copied: "Copied. Send it to",
  fallback: "No email app opened? Copy the message and send it to",
};

export const footer = {
  // TODO: placeholder copy
  tagline: "AI & software engineering, from possibility to reality.",
};

export function industryAnchor(title: string) {
  return `industry-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

type NavDestination = {
  label: string;
  href: string;
  description?: string;
  id?: string;
};

type NavGroup = {
  label: string;
  eyebrow: string;
  featured?: NavDestination;
  items: NavDestination[];
  variant: "wide" | "compact";
};

export const navGroups: NavGroup[] = [
  {
    label: "What we do",
    eyebrow: "Explore ArdbergAI",
    variant: "wide",
    featured: { label: "Overview", href: "/#about", id: "about", description: about.lead },
    items: [
      { label: "Our approach", href: "/#approach", id: "approach", description: approach.title },
      { label: "What we offer", href: "/#offer", id: "offer", description: offer.title },
    ],
  },
  {
    label: "Industries",
    eyebrow: "Where we work",
    variant: "wide",
    featured: { label: "All industries", href: "/#industries", id: "industries", description: industries.title },
    items: industries.items.map(({ title }) => ({
      label: title,
      href: `/#${industryAnchor(title)}`,
      id: industryAnchor(title),
    })),
  },
  {
    label: "Company",
    eyebrow: "Get to know us",
    variant: "compact",
    items: [
      { label: "About ArdbergAI", href: "/#intro", id: "intro" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/#contact", id: "contact" },
    ],
  },
];
