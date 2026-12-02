import type { PortfolioPanel } from '../../config/portfolio';

interface PanelEntry {
  heading: string;
  detail: string;
}

export const panelContent: Record<Exclude<PortfolioPanel, 'Contact'>, PanelEntry[]> = {
  'About Me': [
    { heading: 'Madhav Soni', detail: 'I study Computer Science at BITS Pilani, Goa Campus. I enjoy building software and understanding how the systems underneath it work.' },
  ],
  Projects: [
    { heading: 'Blood Bank AI', detail: 'An independently built AI project in the blood bank domain.' },
    { heading: 'Somatic mosaicism research', detail: 'Computational research on finding low-frequency genetic variants.' },
    { heading: 'DSA revision platform', detail: 'A platform for reviewing data structures and algorithms.' },
    { heading: 'Local LLM experiments', detail: 'Exploring how language models run on local hardware.' },
  ],
  Leadership: [
    { heading: 'BITS Goa Cubing Society', detail: 'As Chief Coordinator, I coordinate the team, help organize cubing events, and build the campus cubing community.' },
  ],
  'Technical Skills': [
    { heading: 'Software engineering', detail: 'Full-stack development, data structures, and algorithms.' },
    { heading: 'AI and data', detail: 'Machine learning, computational analysis, and local language model experimentation.' },
    { heading: 'Systems', detail: 'Operating systems and computer architecture.' },
  ],
  Achievements: [
    { heading: 'Built Blood Bank AI independently', detail: 'Developed an AI project from the ground up.' },
    { heading: 'Led the campus cubing society', detail: 'Served as Chief Coordinator of BITS Goa Cubing Society.' },
  ],
};
