export interface Project {
  id: string;
  title: string;
  category: string;
  visual: 'blood' | 'dsa' | 'kernelx' | 'last-signal' | 'local' | 'resonance' | 'nutri5d';
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
  showcase?: string;
  screenshot?: string;
  caseStudy: [heading: string, copy: string][];
}

export const projects: Project[] = [
  {
    id: 'blood-bank-ai', title: 'Blood Bank AI', category: 'Data science for healthcare', visual: 'blood',
    description: 'Machine-learning supply forecasts, statistical demand projections and inventory analytics for blood-bank planning.',
    stack: ['Python', 'Machine Learning', 'Time Series'],
    github: 'https://github.com/Maddy2437/Blood-Bank-AI',
    demo: 'https://blood-bank-ai-livid.vercel.app/',
    showcase: 'blood-bank-ai.webp',
    screenshot: 'blood-bank-forecast.webp',
    caseStudy: [
      ['The problem', 'Blood banks need to plan around fluctuating demand and limited inventory. Knowing what is in stock today only tells part of the story.'],
      ['The approach', 'I built the project independently around a forecasting workflow. Demand, supply and current inventory are presented together so users can compare the signals when planning stock.'],
    ],
  },
  {
    id: 'dsa-revision-platform', title: 'DSA Revision Platform', category: 'Developer tools', visual: 'dsa',
    description: 'A structured problem sheet with progress tracking, bookmarks and a dedicated revision workflow.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    github: 'https://github.com/Maddy2437/DSA_SHEET',
    demo: 'https://dsasheet-six.vercel.app/',
    showcase: 'dsa-revision-platform.webp',
    screenshot: 'dsa-tracker-dashboard.webp',
    caseStudy: [
      ['The problem', 'A solved problem can still need review. A single completion checkbox makes that distinction hard to track.'],
      ['The approach', 'The platform organizes 455 problems across 18 topics and keeps solving status separate from revision flags and bookmarks. It stores progress locally and offers export and import so users can keep or transfer their progress.'],
    ],
  },
  {
    id: 'kernelx', title: 'KERNELX', category: 'Operating systems & systems engineering', visual: 'kernelx',
    description: 'An interactive real-time operating system simulator with CPU scheduling, process management, virtual memory and execution visualization.',
    stack: ['C++20', 'WebAssembly', 'Emscripten', 'React', 'TypeScript', 'GoogleTest'],
    github: 'https://github.com/Maddy2437/OS_Simulator',
    demo: 'https://os-simulator-lvkw.vercel.app/#overview',
    screenshot: 'kernelx-dashboard.png',
    caseStudy: [
      ['The engine', 'A deterministic C++20 discrete-event engine orders events by simulated timestamp and insertion sequence. Emscripten compiles it to WebAssembly, and a dedicated browser worker runs the simulator independently of the React interface.'],
      ['Scheduling and processes', 'Compare FCFS, non-preemptive SJF, SRTF, Round Robin, non-preemptive Priority and preemptive Priority. Inspect admission, dispatch, I/O blocking, termination, process control blocks, ready queues and interactive Gantt charts.'],
      ['Virtual memory and debugging', 'Explore per-process page tables, address translation, permissions, page faults, a process-tagged TLB and FIFO, LRU and Optimal page replacement. Checkpoint-based time travel supports stepping, seeking, replay and branching.'],
      ['Verification', 'The repository documents 205 native GoogleTest cases, 29 frontend tests, 1,200 scheduling oracle cases and 300 paging runs. The simulator models one CPU and advances in virtual time rather than operating as a real kernel.'],
    ],
  },
  {
    id: 'last-signal', title: 'LAST SIGNAL', category: 'Browser survival & exploration game', visual: 'last-signal',
    description: 'A top-down 2D exploration game with survival mechanics, interactive objects, a day–night cycle and persistent checkpoints.',
    stack: ['React', 'Vite', 'TypeScript', 'Phaser 3', 'Tailwind CSS', 'LocalStorage', 'Playwright'],
    github: 'https://github.com/Maddy2437/Last_signal',
    demo: 'https://lastsignal-sigma.vercel.app/',
    screenshot: 'last-signal-night.png',
    caseStudy: [
      ['Gameplay', 'Explore an abandoned street, walk or sprint in eight directions, collect supplies, manage inventory and survival stats, use a flashlight, rest in a safehouse and tune an emergency radio. A journal and surveyed map track discoveries.'],
      ['Scene management', 'Phaser manages boot, preload, cinematic intro, menu and world scenes; React and Tailwind CSS handle the surrounding interface and Vite builds the browser application. Modular TypeScript systems separate world logic, inventories and interactions. Scene-scoped WASD, arrow and Shift input is reset on blur and removed during shutdown.'],
      ['Lifecycle and persistence', 'Deferred initialization and asynchronous Phaser teardown address React StrictMode remount races and DOM listener leaks. Versioned LocalStorage checkpoints support validation, V1-to-V2 migration, recovery, Continue and New Game.'],
      ['Testing and scope', 'Playwright regression tests cover keyboard movement, collisions, interactions, persistence, scene changes and lifecycle cleanup. Timing checks compare 30 FPS, 60 FPS and larger simulation deltas, and the development log records browser frame sampling. The current playable release is a single exploration slice with campaign infrastructure, not a completed five-chapter game.'],
    ],
  },
];

export const resonanceDigital: Project = {
  id: 'resonance-digital', title: 'Resonance Digital', category: 'Company website', visual: 'resonance',
  description: 'Company website developed during my two-month full-stack development internship at Resonance Digital LLP.',
  stack: ['React', 'TypeScript', 'React Router', 'Tailwind CSS', 'EmailJS', 'Cloudinary'],
  github: 'https://github.com/Maddy2437/Resonance_website',
  demo: 'https://resonancedigital.in/',
  showcase: 'resonance-digital.webp',
  screenshot: 'resonance-contact.webp',
  caseStudy: [
    ['The goal', 'Give visitors a clear place to learn what Resonance Digital offers and explore its work.'],
    ['Internship work', 'Developed responsive service pages, reusable layouts and navigation with React, TypeScript, React Router and Tailwind CSS (May–July 2026).'],
    ['Integrations and deployment', 'Integrated validated EmailJS contact forms and responsive Cloudinary media, and deployed the website using Git and Vercel.'],
  ],
};

export const nutri5d: Project = {
  id: 'nutri5d', title: 'Nutri5D — Billing & Inventory Management System', category: 'Real-world business software', visual: 'nutri5d',
  description: 'A centralized full-stack business management application adopted by Nutri5D for daily billing, stock and financial operations.',
  stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Playwright'],
  github: 'https://github.com/Maddy2437/Nutri5D',
  screenshot: 'nutri5d-daily-closing.png',
  caseStudy: [
    ['The problem', 'Small businesses often manage billing, inventory, customers, suppliers, purchases and financial records through disconnected tools or manual processes. Disconnected workflows make stock difficult to track, increase billing-error risk and make business records difficult to keep accurate.'],
    ['The solution', 'A centralized full-stack application adopted and actively used by Nutri5D for business operations, combining inventory and SKU management, billing and invoice generation, customer and supplier management, purchases, daily financial summaries and cash reconciliation.'],
    ['Business workflows', 'Inventory and SKU management centralize products and stock levels. Billing generates invoices and maintains transaction history; customer records link to invoices. Supplier and purchase records track incoming stock, and daily sales summaries and cash reconciliation consolidate operational finances.'],
    ['Engineering the application', 'React and TypeScript provide the interactive operator workspace. Node.js and Express.js serve the API and business rules. Prisma ORM maps typed data models and migrations to PostgreSQL, which stores customer, invoice, stock and financial records consistently.'],
    ['Reliability', 'Request keys, PostgreSQL advisory and ordered row locks, and atomic transactions make checkout replay-safe and keep invoices and stock changes consistent. Cancellation restores stock and records refunds; Playwright covers browser workflows.'],
  ],
};

export const realWorldProjects = [resonanceDigital, nutri5d];

export function findProject(id: string | undefined) {
  // Keep existing bookmarks usable while retiring the old project content.
  const currentId = id === 'somatic-mosaicism' || id === 'somatic-mosaicism-research' ? 'kernelx'
    : id === 'void-runner' ? 'last-signal' : id;
  return [...projects, ...realWorldProjects].find(project => project.id === currentId)
    ?? (id === 'local-llm-experiments' ? localModels : undefined);
}

const localModels: Project = {
  id: 'local-llm-experiments', title: 'Local LLM Experiments', category: 'AI experiments', visual: 'local',
  description: 'Exploring how language models run on local hardware.',
  stack: ['Local Language Models'],
  caseStudy: [['Experiment focus', 'Testing how memory usage and response latency change when running language models locally.']],
};
