export const siteGraph = {
  home: {
    slug: "home",
    url: "/",
    title: "Chad Lagos",
    type: "Page",
    description: "Consulting and product hub for responsible AI and privacy-preserving tools.",
    tags: ["AI consulting", "responsible AI", "privacy"],
    related: ["consulting", "products", "writing"]
  },
  consulting: {
    slug: "consulting",
    url: "/consulting/",
    title: "AI Consulting",
    type: "Service",
    description: "Practical support for AI workflow design, governance, documentation, and rollout planning.",
    tags: ["workflow design", "governance", "rollout"],
    related: ["responsible-ai-without-enterprise-theater", "privacy-preserving-ai-by-default", "ai-tools-that-augment"]
  },
  products: {
    slug: "products",
    url: "/products/",
    title: "Products and Experiments",
    type: "Page",
    description: "Focused tools that use AI to support human learning, judgment, and agency.",
    tags: ["products", "human-centered AI", "learning"],
    related: ["slangshot", "privacy-preserving-ai-by-default", "building-tools-that-preserve-learning"]
  },
  writing: {
    slug: "writing",
    url: "/writing/",
    title: "Writing",
    type: "Page",
    description: "Notes on responsible AI, product design, privacy, learning, and human-centered automation.",
    tags: ["notes", "ethical AI", "automation"],
    related: ["what-makes-ai-ethical", "privacy-preserving-ai-by-default", "ai-tools-that-augment"]
  },
  about: {
    slug: "about",
    url: "/about/",
    title: "About Chad",
    type: "Page",
    description: "The public consulting and product brand of Chad Lagomarsino.",
    tags: ["Chad Lagomarsino", "Chad Lagos", "AI solutions"],
    related: ["consulting", "products", "contact"]
  },
  contact: {
    slug: "contact",
    url: "/contact/",
    title: "Contact",
    type: "Page",
    description: "Contact Chad Lagos for responsible AI consulting, product collaboration, or relevant team opportunities.",
    tags: ["contact", "consulting", "collaboration"],
    related: ["consulting", "about", "slangshot"]
  },
  slangshot: {
    slug: "slangshot",
    url: "https://slangshot.app/",
    title: "SlangShot",
    type: "Product",
    description: "A privacy-conscious language-learning assistant built around human-centered AI principles.",
    tags: ["language learning", "privacy", "product"],
    related: ["products", "building-tools-that-preserve-learning", "privacy-preserving-ai-by-default"]
  },
  "what-makes-ai-ethical": {
    slug: "what-makes-ai-ethical",
    url: "/writing/what-makes-ai-ethical/",
    title: "What makes AI ethical?",
    type: "Note",
    description: "A placeholder note on ethics, constraints, and practical judgment in AI systems.",
    thesis: "Ethical AI is less a label than a set of visible constraints, accountable choices, and reviewable tradeoffs.",
    status: "Working note",
    tags: ["ethical AI", "responsible AI", "judgment"],
    related: ["privacy-preserving-ai-by-default", "responsible-ai-without-enterprise-theater", "consulting"]
  },
  "privacy-preserving-ai-by-default": {
    slug: "privacy-preserving-ai-by-default",
    url: "/writing/privacy-preserving-ai-by-default/",
    title: "Privacy-preserving AI by default",
    type: "Note",
    description: "A placeholder note on designing AI tools with privacy as a starting condition.",
    thesis: "AI systems should minimize data exposure before relying on policy promises.",
    status: "Planned",
    tags: ["privacy", "responsible AI", "product design"],
    related: ["consulting", "slangshot", "what-makes-ai-ethical"]
  },
  "building-tools-that-preserve-learning": {
    slug: "building-tools-that-preserve-learning",
    url: "/writing/tools-that-preserve-learning/",
    title: "Building tools that preserve learning",
    type: "Note",
    description: "A placeholder note on tools that support understanding without replacing the learning process.",
    thesis: "Learning tools should create better feedback loops without short-circuiting the learner's effort.",
    status: "Working note",
    tags: ["learning", "product design", "human agency"],
    related: ["slangshot", "products", "ai-tools-that-augment"]
  },
  "responsible-ai-without-enterprise-theater": {
    slug: "responsible-ai-without-enterprise-theater",
    url: "/writing/#responsible-ai-without-enterprise-theater",
    title: "Responsible AI without enterprise theater",
    type: "Note",
    description: "A placeholder note on practical governance that helps teams move responsibly.",
    thesis: "Responsible AI should make decisions easier to inspect, not bury teams in process for its own sake.",
    status: "Draft",
    tags: ["governance", "responsible AI", "implementation"],
    related: ["consulting", "what-makes-ai-ethical", "privacy-preserving-ai-by-default"]
  },
  "ai-tools-that-augment": {
    slug: "ai-tools-that-augment",
    url: "/writing/#ai-tools-that-augment",
    title: "AI tools that augment instead of replace",
    type: "Note",
    description: "A placeholder note on automation that protects human judgment and agency.",
    thesis: "The best AI tools increase human range while keeping judgment, review, and responsibility in view.",
    status: "Planned",
    tags: ["automation", "agency", "human-centered AI"],
    related: ["building-tools-that-preserve-learning", "products", "consulting"]
  }
};

export function getGraphEntry(slug) {
  return siteGraph[slug] || null;
}
