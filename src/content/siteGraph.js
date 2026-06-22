export const siteGraph = {
  home: {
    id: "home",
    slug: "home",
    url: "/",
    title: "Chad Lagos",
    type: "Page",
    description: "Consulting, product, and policy hub for responsible AI and privacy-preserving tools.",
    tags: ["AI consulting", "responsible AI", "privacy"],
    related: ["products", "consulting", "writing"],
    backlinks: []
  },
  consulting: {
    id: "consulting",
    slug: "consulting",
    url: "/consulting/",
    title: "AI Consulting",
    type: "Service",
    description: "Practical support for AI workflow design, governance, documentation, and rollout planning.",
    tags: ["workflow design", "governance", "rollout"],
    related: ["responsible-ai-without-enterprise-theater", "privacy-preserving-ai-by-default", "ai-tools-that-augment"],
    backlinks: ["home", "writing", "about"]
  },
  products: {
    id: "products",
    slug: "products",
    url: "/products/",
    title: "Tools",
    type: "Page",
    description: "Focused tools that use AI to support human learning, judgment, and agency.",
    tags: ["products", "tools", "human-centered AI", "learning"],
    related: ["slangshot", "privacy-preserving-ai-by-default", "building-tools-that-preserve-learning"],
    backlinks: ["home", "writing", "about"]
  },
  writing: {
    id: "writing",
    slug: "writing",
    url: "/writing/",
    title: "Writing & Policy",
    type: "Page",
    description: "Writing and policy notes on responsible AI, privacy-preserving tools, human-centered automation, learning, governance, and public-interest technology.",
    tags: ["writing", "policy notes", "responsible AI", "public interest"],
    related: ["what-makes-ai-ethical", "privacy-preserving-ai-by-default", "ai-tools-that-augment"],
    backlinks: ["home", "consulting", "products"]
  },
  about: {
    id: "about",
    slug: "about",
    url: "/about/",
    title: "About Chad",
    type: "Page",
    description: "The public consulting, product, and policy brand of Chad Lagomarsino.",
    tags: ["Chad Lagomarsino", "Chad Lagos", "AI solutions"],
    related: ["products", "consulting", "writing"],
    backlinks: ["home"]
  },
  contact: {
    id: "contact",
    slug: "contact",
    url: "/about/#contact",
    title: "Contact Chad Lagos",
    type: "Page",
    description: "Contact Chad Lagos for responsible AI consulting, product collaboration, policy-oriented technology work, or relevant team opportunities.",
    tags: ["contact", "consulting", "collaboration"],
    related: ["about", "consulting", "slangshot"],
    backlinks: ["home", "consulting"]
  },
  slangshot: {
    id: "slangshot",
    slug: "slangshot",
    url: "https://slangshot.app/",
    title: "SlangShot",
    type: "Tool",
    description: "A privacy-conscious language-learning assistant built around human-centered AI principles.",
    tags: ["language learning", "privacy", "tool"],
    related: ["products", "building-tools-that-preserve-learning", "privacy-preserving-ai-by-default"],
    backlinks: ["products", "writing", "building-tools-that-preserve-learning"],
    external: true
  },
  "what-makes-ai-ethical": {
    id: "what-makes-ai-ethical",
    slug: "what-makes-ai-ethical",
    url: "/writing/what-makes-ai-ethical/",
    title: "What makes AI ethical?",
    type: "Policy Note",
    description: "A working policy note on ethics, human judgment, privacy, accountability, learning, and institutional trust.",
    thesis: "Ethical AI should be evaluated by how it affects human judgment, privacy, accountability, learning, and institutional trust.",
    status: "Working note",
    tags: ["Responsible AI", "Governance", "Human Judgment"],
    related: ["privacy-preserving-ai-by-default", "responsible-ai-without-enterprise-theater", "consulting"],
    backlinks: ["writing", "consulting"]
  },
  "privacy-preserving-ai-by-default": {
    id: "privacy-preserving-ai-by-default",
    slug: "privacy-preserving-ai-by-default",
    url: "/writing/privacy-preserving-ai-by-default/",
    title: "Privacy-preserving AI by default",
    type: "Policy Note",
    description: "A placeholder note on designing AI tools with privacy as a starting condition.",
    thesis: "AI systems should minimize data exposure before relying on policy promises.",
    status: "Planned note",
    tags: ["Privacy", "Product Design", "Responsible AI"],
    related: ["consulting", "slangshot", "what-makes-ai-ethical"],
    backlinks: ["consulting", "products", "writing"]
  },
  "building-tools-that-preserve-learning": {
    id: "building-tools-that-preserve-learning",
    slug: "building-tools-that-preserve-learning",
    url: "/writing/building-tools-that-preserve-learning/",
    title: "Building tools that preserve learning",
    type: "Policy Note",
    description: "A planned policy note on tools that support understanding without replacing the learning process.",
    thesis: "AI tools should help people understand better, not short-circuit the process that builds skill.",
    status: "Planned note",
    tags: ["Learning", "Education", "Human-Centered AI"],
    related: ["slangshot", "products", "ai-tools-that-augment"],
    backlinks: ["products", "writing", "slangshot"]
  },
  "responsible-ai-without-enterprise-theater": {
    id: "responsible-ai-without-enterprise-theater",
    slug: "responsible-ai-without-enterprise-theater",
    url: "/writing/#responsible-ai-without-enterprise-theater",
    title: "Responsible AI without enterprise theater",
    type: "Concept",
    description: "A placeholder note on practical governance that helps teams move responsibly.",
    thesis: "Responsible AI should make decisions easier to inspect, not bury teams in process for its own sake.",
    status: "Draft",
    tags: ["Governance", "Responsible AI", "Implementation"],
    related: ["consulting", "what-makes-ai-ethical", "privacy-preserving-ai-by-default"],
    backlinks: ["consulting", "writing"]
  },
  "ai-tools-that-augment": {
    id: "ai-tools-that-augment",
    slug: "ai-tools-that-augment",
    url: "/writing/#ai-tools-that-augment",
    title: "AI tools that augment instead of replace",
    type: "Concept",
    description: "A placeholder note on automation that protects human judgment and agency.",
    thesis: "The best AI tools increase human range while keeping judgment, review, and responsibility in view.",
    status: "Planned",
    tags: ["Automation", "Agency", "Human-Centered AI"],
    related: ["building-tools-that-preserve-learning", "products", "consulting"],
    backlinks: ["consulting", "products", "writing"]
  }
};

export function getGraphEntry(slug) {
  return siteGraph[slug] || null;
}
