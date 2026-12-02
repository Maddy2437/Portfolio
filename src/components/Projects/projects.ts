export interface Project {
  id: string;
  title: string;
  category: string;
  visual: 'blood' | 'dsa' | 'research' | 'runner' | 'local' | 'resonance';
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
  showcase?: string;
  caseStudy: [heading: string, copy: string][];
}

export const projects: Project[] = [
  {
    id: 'blood-bank-ai', title: 'Blood Bank AI', category: 'Forecasting & analytics', visual: 'blood',
    description: 'Demand and supply forecasting and inventory analytics for blood banks using machine learning.',
    stack: ['Python', 'Machine Learning', 'Time Series'],
    github: 'https://github.com/Maddy2437/Blood-Bank-AI',
    demo: 'https://blood-bank-ai-livid.vercel.app/',
    showcase: 'blood-bank-ai.webp',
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
    caseStudy: [
      ['The problem', 'A solved problem can still need review. A single completion checkbox makes that distinction hard to track.'],
      ['The approach', 'The platform organizes 455 problems across 18 topics and keeps solving status separate from revision flags and bookmarks. It stores progress locally and offers export and import so users can keep or transfer their progress.'],
    ],
  },
  {
    id: 'somatic-mosaicism', title: 'Somatic Mosaicism', category: 'Computational research', visual: 'research',
    description: 'Exploring how to distinguish low-frequency genetic variants from noise in sequencing data.',
    stack: ['Computational Biology', 'Genomic Data Analysis'],
    caseStudy: [
      ['Research question', 'When a variant is present in only a small fraction of cells, what distinguishes a real signal from sequencing and measurement noise?'],
      ['Research focus', 'The project explores how sparse evidence and background noise affect confidence in low-frequency variant calls. The focus is on the computational analysis and its limits.'],
    ],
  },
  {
    id: 'void-runner', title: 'VOID RUNNER', category: 'Browser game', visual: 'runner',
    description: 'A fast-paced browser endless runner with a retro arcade aesthetic.',
    stack: ['Phaser 3', 'TypeScript', 'Vite'],
    showcase: 'void-runner.webp',
    caseStudy: [
      ['The concept', 'A browser arcade runner built around a simple loop: keep moving, react to obstacles and try to beat your last run.'],
      ['The design', 'A dark horizon, clear obstacle silhouettes and restrained neon accents make the moving playfield easy to read.'],
    ],
  },
];

export const resonanceDigital: Project = {
  id: 'resonance-digital', title: 'Resonance Digital', category: 'Company website', visual: 'resonance',
  description: 'The website for Resonance Digital LLP, showcasing its products, services and work.',
  stack: ['React', 'TypeScript', 'Vite', 'Tailwind'],
  github: 'https://github.com/Maddy2437/Resonance_website',
  demo: 'https://resonancedigital.in/',
  showcase: 'resonance-digital.webp',
  caseStudy: [
    ['The goal', 'Give visitors a clear place to learn what Resonance Digital offers and explore its work.'],
    ['The website', 'The site brings the company’s products and services together in a responsive React interface, with a contact flow for inquiries.'],
  ],
};

export function findProject(id: string | undefined) {
  return [...projects, resonanceDigital].find(project => project.id === (id === 'somatic-mosaicism-research' ? 'somatic-mosaicism' : id))
    ?? (id === 'local-llm-experiments' ? localModels : undefined);
}

const localModels: Project = {
  id: 'local-llm-experiments', title: 'Local LLM Experiments', category: 'AI experiments', visual: 'local',
  description: 'Exploring how language models run on local hardware.',
  stack: ['Local Language Models'],
  caseStudy: [['Experiment focus', 'Testing how memory usage and response latency change when running language models locally.']],
};
