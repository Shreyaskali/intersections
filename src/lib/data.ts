import type { Domain, DomainKey, Path, Resource } from "@/types";

export const DOMAINS: Record<DomainKey, Domain> = {
  ai:      { key: "ai",      label: "AI / ML",          cls: "tag-ai" },
  finance: { key: "finance", label: "Finance",           cls: "tag-finance" },
  cloud:   { key: "cloud",   label: "Cloud",             cls: "tag-cloud" },
  arch:    { key: "arch",    label: "Architecture",      cls: "tag-arch" },
  lead:    { key: "lead",    label: "Leadership & Strategy", cls: "tag-lead" },
  entre:   { key: "entre",   label: "Entrepreneurship",  cls: "tag-entre" },
  wm:      { key: "wm",      label: "Wealth Mgmt",       cls: "tag-wm" },
  sc:      { key: "sc",      label: "Supply Chain",      cls: "tag-sc" },
};

const r = (resources: Omit<Resource, "id">[]): Resource[] =>
  resources.map((res, i) => ({ id: `r${i}`, ...res }));

export const PATHS: Path[] = [

  // ── AI cluster ────────────────────────────────────────────────────────────

  {
    slug: "ai-x-finance",
    name: "AI × Finance",
    domains: ["ai", "finance"],
    tier: "free",
    tagline: "How modern AI is reshaping research, modeling, and the day-to-day of being good with money.",
    count: 19,
    hours: 11,
    updated: "Q2 2026",
    price: null,
    priceInr: null,
    flagship: true,
    outcomes: [
      "Read an LLM-generated equity research note and know what to trust",
      "Build a basic agentic workflow for portfolio screening",
      "Speak fluently with quants about how transformers got into finance",
      "Identify where AI is real and where it's still vapor in the FS stack",
    ],
    personas: [
      { title: "Analyst", desc: "You're curious how the buy-side is actually using AI today — beyond the headlines." },
      { title: "Engineer", desc: "You write systems, and you're moving into fintech or wealth tech for the next chapter." },
    ],
    resources: r([
      { title: "The shape of AI in capital markets, 2026", source: "Substack", format: "Article", duration: "14 min", note: "Sets the map for the whole path. Read this first — most of the next twelve resources reference its taxonomy." },
      { title: "Andrej Karpathy: state of LLMs (annotated)", source: "YouTube", format: "YouTube", duration: "1h 12m", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", note: "Skip to 0:23:00 if you've followed Karpathy before. The middle section on inference economics is the part that maps to trading desks." },
      { title: "How JP Morgan ships an LLM into production", source: "Whitepaper", format: "PDF", duration: "22 min", note: "Boring on the surface, sharp underneath. The diagram on page 9 is the single best 'reference architecture' for an enterprise LLM I've found." },
      { title: "Two Sigma on temporal embeddings", source: "Talk", format: "Talk", duration: "38 min", note: "Niche but unlocks a lot. The mental model — markets as a non-stationary sequence — generalizes beyond trading." },
      { title: "The vector database vendor matrix", source: "Newsletter", format: "Article", duration: "9 min", note: "Practitioner survey. Trust the throughput numbers, ignore the marketing copy." },
      { title: "Fine-tuning vs. RAG for analyst workflows", source: "Blog", format: "Article", duration: "12 min" },
      { title: "BloombergGPT — what it actually shipped", source: "arXiv", format: "PDF", duration: "28 min", url: "https://arxiv.org/abs/2303.17564" },
      { title: "Sequoia: prompt engineering for finance teams", source: "YouTube", format: "YouTube", duration: "44 min" },
      { title: "Earnings calls as a structured data problem", source: "Substack", format: "Article", duration: "11 min" },
    ]),
  },

  {
    slug: "ai-x-investing",
    name: "AI × Investing",
    domains: ["ai", "finance"],
    tier: "paid",
    tagline: "Practical AI for portfolio construction, risk, and the everyday investor's research stack.",
    count: 21,
    hours: 14,
    updated: "Q1 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Build a defensible AI-assisted research process for individual names",
      "Use embedding search to surface comparables and supply-chain signals",
      "Understand the failure modes of LLMs against financial statements",
      "Critique an AI-generated investment thesis as if you wrote it yourself",
    ],
    personas: [
      { title: "Individual Investor", desc: "You manage your own book and want AI to be a force multiplier, not a hallucination machine." },
      { title: "Wealth Advisor", desc: "You serve clients and need to know which tools are real before recommending them." },
    ],
    resources: r([
      { title: "Tool-augmented research, end to end", source: "YouTube", format: "YouTube", duration: "58 min", note: "Watch start to finish. The cheap, repeatable workflow demonstrated at 0:31:00 is worth the price of the path on its own." },
      { title: "Why financial statements break LLMs", source: "Paper", format: "PDF", duration: "19 min", url: "https://arxiv.org/abs/2304.07619", note: "Important grounding. The failure modes here show up in every consumer-grade 'AI for investing' product on the market." },
      { title: "Embedding-based screening with FinBERT", source: "Article", format: "Article", duration: "16 min", note: "Hands-on. Open the colab in a second tab while you read." },
    ]),
  },

  {
    slug: "ai-x-wealth-management",
    name: "AI × Wealth Management",
    domains: ["ai", "wm"],
    tier: "paid",
    tagline: "What advisors actually use, what compliance allows, and where the puck is going.",
    count: 18,
    hours: 10,
    updated: "Q1 2026",
    price: 49,
    priceInr: 3490,
    outcomes: [
      "Audit an AI co-pilot for a wealth advisor against fiduciary obligations",
      "Map the vendor landscape of advisor-facing AI without the noise",
      "Articulate the gap between RIA-grade and bank-grade AI tooling",
    ],
    personas: [
      { title: "Advisor", desc: "You want AI that actually helps, without losing the relationship that pays the bills." },
      { title: "Wealth-Tech PM", desc: "You build products for advisors and need a clear-eyed view of the field." },
    ],
    resources: [],
  },

  {
    slug: "ai-x-architecture",
    name: "AI × Architecture",
    domains: ["ai", "arch"],
    tier: "free",
    tagline: "Designing systems that serve models — not just run them.",
    count: 16,
    hours: 10,
    updated: "Q3 2026",
    price: null,
    priceInr: null,
    outcomes: [
      "Design an LLM-backed service that degrades gracefully when the model misbehaves",
      "Choose between fine-tuning, RAG, and prompt engineering for a given use case",
      "Architect a vector store and retrieval pipeline that survives production load",
      "Evaluate model-serving options (managed API vs self-hosted) on real cost curves",
    ],
    personas: [
      { title: "ML Engineer", desc: "You're moving from notebook to production and need the system design vocabulary to do it cleanly." },
      { title: "Staff Engineer", desc: "Your team is being asked to 'add AI' — you want to make calls that hold up in 18 months." },
    ],
    resources: [],
  },

  {
    slug: "ai-x-leadership",
    name: "AI × Leadership",
    domains: ["ai", "lead"],
    tier: "paid",
    tagline: "From AI strategy to AI governance — what every senior leader needs to know without becoming an engineer.",
    count: 14,
    hours: 9,
    updated: "Q3 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Evaluate an AI vendor's claims without needing a data scientist in the room",
      "Build and retain an AI team in a market where everyone is hiring them",
      "Write an AI strategy memo that a board will actually read",
      "Understand AI governance obligations — liability, auditability, regulatory exposure — before they become your problem",
      "Decide when to build, buy, or wait — and defend the call upward",
    ],
    personas: [
      { title: "CTO / VP Engineering", desc: "You set the technical direction and need an honest map of where AI strategy, governance, and team-building intersect." },
      { title: "Board Member / Executive", desc: "You're accountable for AI decisions your organisation makes. This is how you exercise that oversight." },
    ],
    resources: [],
  },

  {
    slug: "ai-x-supply-chain",
    name: "AI × Supply Chain",
    domains: ["ai", "sc"],
    tier: "paid",
    tagline: "Forecasting, routing, procurement — where machine learning is quietly reshaping physical operations.",
    count: 15,
    hours: 10,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Evaluate demand forecasting approaches against your actual data constraints",
      "Identify which supply chain problems are ML problems and which aren't",
      "Understand what a digital twin is and when it earns its infrastructure cost",
      "Avoid the vendor trap: where AI in SCM is mature vs still marketing copy",
    ],
    personas: [
      { title: "Supply Chain Manager", desc: "You run ops and are being asked to 'use AI.' You want a clear-eyed view of what's real." },
      { title: "Logistics Tech Lead", desc: "You build the systems. You need to know which ML patterns actually hold in production." },
    ],
    resources: [],
  },

  {
    slug: "ai-x-cloud",
    name: "AI × Cloud",
    domains: ["ai", "cloud"],
    tier: "paid",
    tagline: "The infrastructure layer that makes AI production-grade — and keeps it from bankrupting you.",
    count: 14,
    hours: 9,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Model the true cost of inference at scale before committing to an architecture",
      "Compare managed model APIs vs self-hosted on real latency and cost curves",
      "Design a cloud AI platform that other teams can build on without your help",
      "Avoid the GPU instance trap that doubles cloud bills without doubling output",
    ],
    personas: [
      { title: "Platform Engineer", desc: "You own the infrastructure. AI workloads are landing and you need a coherent strategy." },
      { title: "ML Infrastructure Engineer", desc: "You sit between model development and production. This path maps your full terrain." },
    ],
    resources: [],
  },

  {
    slug: "entrepreneurship-x-ai",
    name: "Entrepreneurship × AI",
    domains: ["entre", "ai"],
    tier: "paid",
    tagline: "Going from 'AI is changing everything' to 'here is what I am building next month.'",
    count: 20,
    hours: 12,
    updated: "Q2 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Pick wedge problems where small teams beat incumbents",
      "Estimate the unit economics of an LLM-backed product candidly",
      "Build a v0 with vibes, ship a v1 with discipline",
    ],
    personas: [
      { title: "Solo Founder", desc: "You're 0→1 and want to skip the consulting-grade thinkfluencer takes." },
      { title: "Indie Hacker", desc: "You'll ship in evenings and weekends. You need leverage, not theory." },
    ],
    resources: [],
  },

  // ── Finance cluster ───────────────────────────────────────────────────────

  {
    slug: "finance-x-cloud",
    name: "Finance × Cloud",
    domains: ["finance", "cloud"],
    tier: "paid",
    tagline: "FinTech infrastructure — the parts of cloud that are different when money is the payload.",
    count: 15,
    hours: 11,
    updated: "Q1 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Design a ledger that you'd still trust at 100x the volume",
      "Map the regulatory surface area of cloud in financial services",
      "Decide between event sourcing and double-entry without religion",
    ],
    personas: [
      { title: "FinTech Engineer", desc: "You're building rails. Correctness matters more than novelty." },
    ],
    resources: [],
  },

  {
    slug: "finance-x-entrepreneurship",
    name: "Finance × Entrepreneurship",
    domains: ["finance", "entre"],
    tier: "free",
    tagline: "From term sheets to unit economics — the financial literacy every founder needs before they need it.",
    count: 16,
    hours: 10,
    updated: "Q3 2026",
    price: null,
    priceInr: null,
    outcomes: [
      "Read a term sheet and know which clauses actually matter",
      "Build a unit economics model that a Series A investor won't pull apart",
      "Understand what VCs see — and don't see — in your numbers",
      "Navigate the India funding landscape: angels, micro-VCs, institutional rounds",
    ],
    personas: [
      { title: "First-Time Founder", desc: "You're raising for the first time and don't want to learn term sheets the expensive way." },
      { title: "Pre-Seed Operator", desc: "You're running lean and need financial fluency before you can afford a CFO." },
    ],
    resources: [],
  },

  {
    slug: "finance-x-leadership",
    name: "Finance × Leadership",
    domains: ["finance", "lead"],
    tier: "paid",
    tagline: "Financial fluency, governance literacy, and the strategic instincts that make senior leaders irreplaceable.",
    count: 18,
    hours: 11,
    updated: "Q3 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Read a P&L and a cash flow statement like a CFO, not an observer",
      "Make capital allocation decisions with conviction and communicate the reasoning to a board",
      "Understand your fiduciary obligations as a director or senior officer — in India and globally",
      "Build a budgeting and forecasting cadence your team actually trusts",
      "Spot the governance red flags in a company before they become front-page news",
    ],
    personas: [
      { title: "VP / Director moving to C-Suite", desc: "You're stepping into a role where financial and governance accountability lands on your desk." },
      { title: "Board Director / Independent Director", desc: "You sit on a board and need to exercise oversight, not just attendance." },
      { title: "Engineering Leader", desc: "You make expensive decisions daily. Financial and governance context makes them better ones." },
    ],
    resources: [],
  },

  {
    slug: "finance-x-architecture",
    name: "Finance × Architecture",
    domains: ["finance", "arch"],
    tier: "paid",
    tagline: "System design when correctness is non-negotiable and the payload is money.",
    count: 14,
    hours: 9,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Design a double-entry ledger that survives concurrent writes and reconciliation at scale",
      "Implement idempotency in payment flows without the distributed systems religion",
      "Choose between event sourcing and traditional state for a given financial use case",
      "Reason about regulatory audit trails as an architectural constraint, not an afterthought",
    ],
    personas: [
      { title: "FinTech Engineer", desc: "You're building financial software and correctness failures are not acceptable." },
      { title: "Banking Architect", desc: "You design core systems. You want patterns that have survived real production." },
    ],
    resources: [],
  },

  {
    slug: "finance-x-supply-chain",
    name: "Finance × Supply Chain",
    domains: ["finance", "sc"],
    tier: "paid",
    tagline: "Working capital, trade finance, and the balance sheet hiding inside your operations.",
    count: 14,
    hours: 9,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Model inventory as a financial instrument, not just an operational one",
      "Understand supply chain financing vehicles: factoring, reverse factoring, dynamic discounting",
      "Connect operational decisions — safety stock, lead times, supplier terms — to balance sheet outcomes",
      "Design a working capital strategy that survives demand shocks",
    ],
    personas: [
      { title: "CFO of a Product Company", desc: "Your operations are eating your cash. This path maps exactly where it goes." },
      { title: "Supply Chain Finance Professional", desc: "You sit between treasury and operations. This is your field, structured." },
    ],
    resources: [],
  },

  // ── Cloud & Architecture cluster ──────────────────────────────────────────

  {
    slug: "cloud-x-software-architecture",
    name: "Cloud × Software Architecture",
    domains: ["cloud", "arch"],
    tier: "paid",
    tagline: "Designing systems that are cheap to run, easy to evolve, and obvious to operate.",
    count: 17,
    hours: 13,
    updated: "Q1 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Pick a cloud topology that matches a system's actual access pattern",
      "Reason about the FinOps consequences of an architecture before shipping",
      "Defend a serverless-vs-container call to a skeptical staff engineer",
      "Spot the architectural anti-patterns that show up in every cloud migration",
    ],
    personas: [
      { title: "Senior Engineer", desc: "You're picking the shape of a new platform and want decisions you can still defend in 24 months." },
      { title: "Architect", desc: "You translate business asks into systems and want a sharper vocabulary for the cloud part." },
    ],
    resources: r([
      { title: "The well-architected framework, distilled", source: "AWS", format: "PDF", duration: "32 min", note: "Skim. The original is bloated. This distillation has the 80%." },
      { title: "Serverless at scale: Liberty Mutual", source: "Talk", format: "Talk", duration: "44 min", note: "Best public case study of serverless past hello-world. Mind the cost slides around 0:28." },
    ]),
  },

  {
    slug: "cloud-x-entrepreneurship",
    name: "Cloud × Entrepreneurship",
    domains: ["cloud", "entre"],
    tier: "paid",
    tagline: "Zero to production — the infrastructure decisions that won't come back to haunt you at Series A.",
    count: 13,
    hours: 8,
    updated: "Q3 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Choose a cloud architecture you can defend at 10x your current load — and 10x your current bill",
      "Avoid the five cost traps that quietly kill early-stage cloud budgets",
      "Build observability in from day one without a dedicated platform team",
      "Make the managed-vs-self-hosted call on your critical infrastructure before it's urgent",
    ],
    personas: [
      { title: "Technical Founder", desc: "You're making infrastructure calls alone. This path is the senior engineer you don't have yet." },
      { title: "Early-Stage CTO", desc: "You inherited the architecture. Now you need to know what to fix before it becomes a crisis." },
    ],
    resources: [],
  },

  {
    slug: "cloud-x-leadership",
    name: "Cloud × Leadership",
    domains: ["cloud", "lead"],
    tier: "paid",
    tagline: "Owning the platform — from engineering culture to FinOps governance.",
    count: 13,
    hours: 8,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Build a platform team that other teams want to use rather than route around",
      "Make cloud cost a first-class engineering concern without moralizing about it",
      "Design an on-call structure that doesn't burn your best engineers",
      "Run a cloud migration without it becoming a multi-year org tax",
    ],
    personas: [
      { title: "Engineering Manager", desc: "You own infrastructure but not strategy yet. This path gets you there." },
      { title: "VP Infrastructure / Platform", desc: "You're building the team and the culture simultaneously. This path maps both." },
    ],
    resources: [],
  },

  {
    slug: "cloud-x-supply-chain",
    name: "Cloud × Supply Chain",
    domains: ["cloud", "sc"],
    tier: "paid",
    tagline: "Digital supply chains — real-time visibility, IoT data, and cloud-native logistics platforms.",
    count: 13,
    hours: 8,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Architect a real-time visibility layer for physical operations",
      "Evaluate cloud logistics platforms without getting locked into a vendor's roadmap",
      "Understand edge computing trade-offs for warehouse, fleet, and last-mile applications",
      "Design event-driven pipelines that absorb the chaos of physical operations data",
    ],
    personas: [
      { title: "Supply Chain Tech Architect", desc: "You're modernising a physical operations stack. Cloud is the obvious move — this is how to do it right." },
      { title: "Logistics Engineering Lead", desc: "You build the tech that moves things. This path gives you the cloud vocabulary for it." },
    ],
    resources: [],
  },

  // ── Architecture × Leadership cluster ────────────────────────────────────

  {
    slug: "software-architecture-x-leadership",
    name: "Software Architecture × Leadership",
    domains: ["arch", "lead"],
    tier: "free",
    tagline: "The technical decisions that shape teams, the human moves that shape architectures, and the strategic lens that connects both.",
    count: 16,
    hours: 9,
    updated: "Q2 2026",
    price: null,
    priceInr: null,
    outcomes: [
      "Run an architecture review without it becoming a status meeting",
      "Translate Conway's Law into team topology choices, both directions",
      "Make a 'boring tech' case to a board without sounding boring",
      "Frame architecture decisions as strategic choices — not just engineering ones",
    ],
    personas: [
      { title: "Staff Engineer", desc: "You're scaling beyond just shipping code. You influence teams, roadmaps, and strategy." },
      { title: "Engineering Lead", desc: "You're picking what your team builds with for the next two years — and defending it upward." },
    ],
    resources: [],
  },

  {
    slug: "architecture-x-entrepreneurship",
    name: "Architecture × Entrepreneurship",
    domains: ["arch", "entre"],
    tier: "paid",
    tagline: "The technical decisions a startup makes in year one, it lives with for a decade.",
    count: 13,
    hours: 8,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Pick a monolith-vs-services stance you can defend at your current stage — and revisit cleanly later",
      "Manage technical debt as a business risk, not an engineering complaint",
      "Structure a codebase for a team that's about to double in 6 months",
      "Know which architectural decisions are reversible and which ones you live with forever",
    ],
    personas: [
      { title: "Technical Co-Founder", desc: "You're making architectural calls alone that your future team will inherit." },
      { title: "Early CTO", desc: "You've inherited someone else's decisions. You need to know which ones to undo first." },
    ],
    resources: [],
  },

  // ── Leadership cluster ────────────────────────────────────────────────────

  {
    slug: "leadership-x-entrepreneurship",
    name: "Leadership × Entrepreneurship",
    domains: ["lead", "entre"],
    tier: "free",
    tagline: "Founder-mode, operator-mode, and the governance layer that shows up the moment you take outside capital.",
    count: 16,
    hours: 9,
    updated: "Q2 2026",
    price: null,
    priceInr: null,
    outcomes: [
      "Diagnose what's actually slow in your org without firing anyone",
      "Hire for the next stage instead of the current crisis",
      "Run a leadership team that disagrees in public and aligns in private",
      "Understand what changes in your obligations — and your exposure — the moment you have a board",
    ],
    personas: [
      { title: "Founder/CEO", desc: "You're past product-market fit and into the people, governance, and strategy problem." },
      { title: "Founding Team Member", desc: "You're building the leadership culture from scratch. This is the reading list for that." },
    ],
    resources: [],
  },

  {
    slug: "leadership-x-supply-chain",
    name: "Leadership × Supply Chain",
    domains: ["lead", "sc"],
    tier: "paid",
    tagline: "Transforming operations — the human decisions inside every supply chain overhaul.",
    count: 13,
    hours: 8,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Lead a supply chain transformation without destroying the operational org in the process",
      "Manage 3PL and supplier relationships at a scale where the relationships do more than the contracts",
      "Build a culture of operational excellence that survives a leadership change",
      "Make the make-vs-buy-vs-outsource call and get the org to execute it cleanly",
    ],
    personas: [
      { title: "COO", desc: "You own the whole operation. This path is the leadership curriculum for it." },
      { title: "VP Supply Chain", desc: "You're running a transformation. This is how to lead it without losing the team." },
    ],
    resources: [],
  },

  {
    slug: "leadership-x-wealth-management",
    name: "Leadership × Wealth Management",
    domains: ["lead", "wm"],
    tier: "paid",
    tagline: "Building and leading an advisory practice — from client trust to team culture.",
    count: 12,
    hours: 8,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Build a wealth advisory practice that scales without losing the personal touch that built it",
      "Manage a team of advisors without becoming a compliance bottleneck",
      "Retain client relationships through market cycles, leadership changes, and firm transitions",
      "Create a culture of continuous learning in a profession that changes regulatory shape every few years",
    ],
    personas: [
      { title: "Advisory Practice Head", desc: "You run a team of advisors and need the leadership layer to match the technical one." },
      { title: "Senior Advisor Moving Into Management", desc: "You've built a great client book. Now you're being asked to build a great team." },
    ],
    resources: [],
  },

  // ── Entrepreneurship cluster ───────────────────────────────────────────────

  {
    slug: "entrepreneurship-x-wealth-management",
    name: "Entrepreneurship × Wealth Management",
    domains: ["entre", "wm"],
    tier: "paid",
    tagline: "After the exit — the financial decisions founders get wrong and how to get them right.",
    count: 14,
    hours: 9,
    updated: "Q3 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Navigate a liquidity event without making the decisions that every founder regrets at 3am",
      "Allocate a concentrated equity position intelligently — and understand the tax structure in India",
      "Build an angel investing practice that doesn't destroy your personal balance sheet",
      "Understand the difference between wealth preservation and wealth creation — and which one you need now",
    ],
    personas: [
      { title: "Founder Post-Series B or Exit", desc: "You've made it. Now the decisions are different — and nobody gave you the playbook." },
      { title: "Equity-Rich Employee", desc: "Your ESOP vested. This path is how you think about what comes next." },
    ],
    resources: [],
  },

  {
    slug: "entrepreneurship-x-supply-chain",
    name: "Entrepreneurship × Supply Chain",
    domains: ["entre", "sc"],
    tier: "paid",
    tagline: "Building a commerce or D2C business — the supply chain is your moat, not an afterthought.",
    count: 13,
    hours: 8,
    updated: "Q4 2026",
    price: 39,
    priceInr: 3490,
    outcomes: [
      "Design a supply chain that absorbs your first 10x growth without a full replatform",
      "Pick a 3PL partner without getting locked into their ceiling",
      "Understand the unit economics of physical logistics before they kill your margins",
      "Decide when to own your supply chain and when owning it is the mistake",
    ],
    personas: [
      { title: "D2C Founder", desc: "You're building a physical product business. The supply chain is where your margins live." },
      { title: "Commerce Startup Operator", desc: "You run growth and ops together. This path gives you the supply chain half of that equation." },
    ],
    resources: [],
  },

];

export const PRO_FOUNDER_PRICE_INR = 24990;
export const PRO_PUBLIC_PRICE_INR  = 24990;
export const PRO_FOUNDER_SLOTS     = 100;

export function getPath(slug: string): Path | undefined {
  return PATHS.find((p) => p.slug === slug);
}

export function hasAccess(
  unlockedSlugs: string[],
  isPro: boolean,
  path: Path
): boolean {
  if (path.tier === "free") return true;
  if (isPro) return true;
  return unlockedSlugs.includes(path.slug);
}

export function relatedPaths(path: Path, limit = 3): Path[] {
  return PATHS.filter(
    (p) => p.slug !== path.slug && p.domains.some((d) => path.domains.includes(d))
  ).slice(0, limit);
}
