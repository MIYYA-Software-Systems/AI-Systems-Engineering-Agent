export const site = {
  name: "Melvin Reeves",
  positioning: "AI Innovator | Systems Design Engineer | Technology Architect",
  title:
    "Melvin Reeves — AI Innovator, Systems Design Engineer, Technology Architect",
  description:
    "Melvin Reeves designs and builds intelligent systems that turn complex ideas into powerful technology.",
  jobTitle: "AI Innovator, Systems Design Engineer, Technology Architect",
  portrait: {
    src: "/portrait.webp",
    width: 1672,
    height: 941,
    alt: "Melvin Reeves seated at a desk in a technology office, with code and an architecture diagram on the monitors behind him.",
  },
  hero: {
    eyebrow: "AI Innovator · Systems Design Engineer · Technology Architect",
    headline: "Engineering Intelligent Systems. Building What's Next.",
    copy: "I'm Melvin Reeves — an AI innovator and systems design engineer focused on building intelligent software, advanced web applications, and AI-powered systems.",
    primary: { href: "#projects", label: "Explore My Work" },
    secondary: { href: "#process", label: "How I Build Systems" },
  },
  about: {
    id: "about",
    index: "01",
    title: "Technology Is More Than Code. It's How Systems Think.",
    copy: "I work where artificial intelligence, systems engineering, architecture, and innovation meet. The interesting part of a system is how it thinks: which component owns a decision, how data moves, and how the parts stay understandable as the idea grows. I am actively developing that craft and building toward real-world AI-powered systems.",
  },
  process: {
    id: "process",
    index: "02",
    title: "From Concept to Intelligent Systems.",
    note: "Select a stage. These sentences describe a way of working. They are not a record of a finished product.",
    stages: [
      {
        id: "discovery",
        label: "Discovery & Requirements",
        detail: "Understand the problem.",
      },
      {
        id: "systems-design",
        label: "Systems Design",
        detail: "Define the architecture and the data flows.",
      },
      {
        id: "infrastructure",
        label: "Architecture & Infrastructure",
        detail: "Frontend, backend, APIs, databases, cloud, and security.",
      },
      {
        id: "agents",
        label: "AI Agent Engineering",
        detail:
          "Specialized agents for development, research, testing, and review.",
      },
      {
        id: "development",
        label: "Development & Integration",
        detail: "Build the pieces and integrate them.",
      },
      {
        id: "quality",
        label: "Testing & Quality Assurance",
        detail:
          "Validate function, performance, security, reliability, and the ability to grow.",
      },
      {
        id: "deployment",
        label: "Deployment & Optimization",
        detail: "Deploy, monitor, and improve.",
      },
    ],
  },
  innovation: {
    id: "innovation",
    index: "03",
    title: "Engineering the Future with Artificial Intelligence.",
    copy: "These are the areas I am studying and building toward. The labels say which ones are already part of how I work, and which ones are still exploration. I would rather show the distinction than imply a finished platform.",
    caption:
      "A sketch of agents dividing work. This is a direction, not a running multi-agent system.",
    agents: ["Research", "Build", "Test", "Review"],
    topics: [
      { name: "Generative AI", label: "Exploring" },
      { name: "AI coding agents", label: "Exploring" },
      { name: "Multi-agent orchestration", label: "Exploring" },
      { name: "Autonomous workflows", label: "Exploring" },
      { name: "AI-powered applications", label: "Exploring" },
      { name: "Intelligent automation", label: "Exploring" },
      { name: "Prompt engineering", label: "In practice, limited" },
      { name: "Systems architecture", label: "Point of view" },
      {
        name: "AI-assisted software development",
        label: "In practice",
      },
    ],
  },
  architecture: {
    id: "architecture",
    index: "04",
    title: "Thinking Beyond the Application.",
    statement:
      "This is how I think about the parts of a system. It is not a map of a platform I have already shipped.",
    layers: [
      {
        id: "experience",
        label: "Experience",
        nodes: [
          {
            id: "ui",
            label: "UI",
            detail: "The surface a person sees and uses.",
          },
          {
            id: "frontend",
            label: "Frontend",
            detail:
              "The application that renders that surface and talks to the services behind it.",
          },
        ],
      },
      {
        id: "edge",
        label: "Edge",
        nodes: [
          {
            id: "gateway",
            label: "API gateway",
            detail: "The front door that receives requests and routes them.",
          },
          {
            id: "auth",
            label: "Authentication",
            detail: "The check that a request is allowed to enter.",
          },
        ],
      },
      {
        id: "application",
        label: "Application",
        nodes: [
          {
            id: "backend",
            label: "Backend services",
            detail: "The programs that carry out the work behind the interface.",
          },
          {
            id: "logic",
            label: "Application logic",
            detail: "The rules that decide what the system should do.",
          },
          {
            id: "agent-services",
            label: "AI agent services",
            detail:
              "Focused workers a system can call for a specific task. Shown as a direction, not as a service this site is running.",
          },
        ],
      },
      {
        id: "data",
        label: "Data",
        nodes: [
          {
            id: "postgres",
            label: "PostgreSQL",
            detail:
              "A relational database for structured records. Shown as a typical part of a system. This website does not use a database.",
          },
        ],
      },
      {
        id: "operations",
        label: "Operations",
        nodes: [
          {
            id: "cloud",
            label: "Cloud",
            detail: "The place the software runs.",
          },
          {
            id: "monitoring",
            label: "Monitoring and security",
            detail: "Watching the system, and protecting it, while it runs.",
          },
        ],
      },
    ],
  },
  stack: {
    id: "stack",
    index: "05",
    title: "The Technologies Behind the Systems.",
    note: "In use on this website means this site is built with that tool. It does not mean another product is already running. Exploring means I have not shipped it in the repositories behind this work.",
    groups: [
      {
        name: "Version control",
        items: [
          { name: "Git", label: "In use" },
          { name: "GitHub", label: "In use" },
        ],
      },
      {
        name: "AI",
        items: [
          { name: "OpenAI", label: "Exploring" },
          { name: "Generative AI", label: "Exploring" },
          { name: "Agents", label: "Exploring" },
        ],
      },
      {
        name: "Languages",
        items: [
          { name: "JavaScript", label: "Exploring" },
          { name: "TypeScript", label: "In use on this website" },
          { name: "Python", label: "Exploring" },
        ],
      },
      {
        name: "Interface",
        items: [
          { name: "React", label: "In use on this website" },
          { name: "Next.js", label: "In use on this website" },
        ],
      },
      {
        name: "Server",
        items: [
          { name: "Node.js", label: "In use on this website" },
          { name: "API architecture", label: "Exploring" },
        ],
      },
      {
        name: "Data",
        items: [{ name: "PostgreSQL", label: "Exploring" }],
      },
      {
        name: "Delivery",
        items: [
          { name: "Cloud", label: "Exploring" },
          { name: "Containers", label: "Exploring" },
          { name: "Pipelines", label: "Exploring" },
          { name: "Testing", label: "Exploring" },
          { name: "CI/CD", label: "Exploring" },
        ],
      },
    ],
  },
  projects: {
    id: "projects",
    index: "06",
    title: "Ideas Become Systems.",
    items: [
      {
        id: "agents-platform",
        title: "AI Systems Engineering Platform",
        description:
          "A direction for software work in which specialized agents coordinate development, research, testing, and review. The private repository holds that intent. What is built here so far is this website, not the agent platform.",
        tags: ["Agents (intended)", "Coordination (intended)"],
        status:
          "Concept — private repository. This website lives here. The agent software does not.",
        href: null,
      },
      {
        id: "diesel",
        title: "Diesel Filter Cross-Reference Platform",
        description:
          "A structured database and search for compatible heavy-duty diesel engine filters. The public repository states that idea. It contains a readme, not the catalog or the search.",
        tags: ["Structured data (intended)", "Search (intended)"],
        status:
          "Concept — public repository placeholder. No application, database, or search has been built.",
        href: "https://github.com/MelvinR2026/Quality-Diesel-Parts",
      },
      {
        id: "web-experiments",
        title: "AI-Powered Web Applications",
        description:
          "Experiments in applying AI inside web applications. No experiment repository or public demo was identified for this card.",
        tags: ["Web applications (exploring)", "AI (exploring)"],
        status: "Exploration — no public experiment URL yet.",
        href: null,
      },
    ],
  },
  philosophy: {
    id: "philosophy",
    index: "07",
    title: "Build Smarter. Think Bigger. Engineer What's Next.",
    principles: [
      {
        title: "Architecture before implementation.",
        detail: "Decide how the system fits together before writing the feature.",
      },
      {
        title: "Systems thinking before code.",
        detail:
          "Understand the parts, the data, and the boundaries first.",
      },
      {
        title: "AI as an engineering multiplier.",
        detail:
          "Use AI to accelerate engineering work, and stay responsible for the design.",
      },
      {
        title: "Specialized agents collaborating.",
        detail:
          "Give focused tasks to focused agents when that work exists, rather than treating one prompt as the whole system.",
      },
      {
        title: "Quality over shortcuts.",
        detail:
          "Prefer a clear, checked result over a faster one that cannot be trusted.",
      },
      {
        title: "Security and scalability from the start.",
        detail:
          "Include access, data protection, and room to grow in the design, sized to the real system.",
      },
      {
        title: "Continuous learning.",
        detail: "The work is to keep developing the craft while building.",
      },
    ],
  },
  contact: {
    id: "contact",
    index: "08",
    title: "Let's Build Something Intelligent.",
    unavailable:
      "This form does not send email yet. Submitting it will tell you that nothing was delivered.",
    available:
      "You will see a confirmation only if the mail service accepts the message.",
    sent: "Your message was sent. The mail service accepted it. That does not mean it has been read.",
    notConfigured:
      "This form is not sending messages yet. Nothing was delivered.",
    notDelivered: "Your message was not delivered. You can try again.",
    unconfirmed: "The page could not confirm delivery.",
    rateLimited: "Please wait, then try again. Nothing new was sent.",
    rejected: "The page could not send this message.",
  },
  footer: {
    social: ["LinkedIn", "GitHub", "The Melvin Reeves Show"],
  },
  nav: [
    { href: "#about", label: "About" },
    { href: "#process", label: "Process" },
    { href: "#innovation", label: "AI" },
    { href: "#architecture", label: "Architecture" },
    { href: "#stack", label: "Stack" },
    { href: "#projects", label: "Work" },
    { href: "#philosophy", label: "Philosophy" },
    { href: "#contact", label: "Contact" },
  ],
} as const;

export type ArchitectureNode = {
  id: string;
  label: string;
  detail: string;
};
