function hashString(str: string) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) + str.charCodeAt(i);
    h = h & h;
  }
  return Math.abs(h);
}

function mulberry32(seed: number) {
  let a = seed;
  return function() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TITLE_POOLS = [
  {
    test: /solana|web3|crypto|blockchain|nft|defi/i,
    pool: ["Chain Whisperer", "Proof-of-Ship", "Gas Fee Survivor", "Trustless Builder",
           "Mempool Wanderer", "Block Confirmer", "Wallet Connect Wrangler", "Rug Pull Survivor",
           "Consensus Seeker", "On-chain Oracle"]
  },
  {
    test: /\bai\b|\bml\b|\bllm\b|machine learning|artificial intelligence|neural/i,
    pool: ["Token Sampler", "Loss Minimizer", "Gradient Chaser", "Hallucination Debugger",
           "Prompt Whisperer", "Embedding Wrangler", "Overfit Avoider", "Context Window Juggler",
           "Attention Head Hunter", "Inference Optimizer"]
  },
  {
    test: /frontend|front-end|react|next\.?js|vue|svelte|ui\b/i,
    pool: ["DOM Surgeon", "Re-render Avoider", "CSS Untangler", "Hydration Healer",
           "Flexbox Philosopher", "Pixel Perfectionist", "State Management Sage", "Component Composer",
           "Z-Index Wizard", "Layout Shift Slayer"]
  },
  {
    test: /backend|back-end|node|python|fastapi|django|golang|\bgo\b|rust|java\b/i,
    pool: ["Latency Killer", "Schema Whisperer", "Queue Tamer", "Race Condition Hunter",
           "Index Optimizer", "Cache Invalidator", "API Contract Keeper", "Deadlock Diffuser",
           "Throughput Chaser", "Migration Survivor"]
  },
  {
    test: /full\s?stack/i,
    pool: ["Stack Overflow Survivor", "The Full Stacker", "Merge Conflict Mediator",
           "End-to-End Everything", "Frontend by Day Backend by Night", "API-to-Pixel Pipeline",
           "Full Send Developer", "Context Switcher Supreme", "Monorepo Marshal", "Ship It All Engineer"]
  }
];

const DEFAULT_POOL = ["Shipping in Production", "404 Not Sleeping", "Builder of Things",
  "Commit Message Poet", "Keyboard Alchemist", "Bug Whisperer", "Deploy Friday Daredevil",
  "Terminal Dweller", "Idea to Prod Pipeline", "Sunrise Committer"];

export function pickTitle(name: string, stack: string) {
  const combined = (name || '') + '::' + (stack || '');
  const seed = hashString(combined);
  const rand = mulberry32(seed);

  let pool = DEFAULT_POOL;
  for (const entry of TITLE_POOLS) {
    if (entry.test.test(stack || '')) { pool = entry.pool; break; }
  }
  const idx = Math.floor(rand() * pool.length) % pool.length;
  return pool[idx];
}
