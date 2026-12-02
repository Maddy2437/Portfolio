import type { PortfolioPanel } from '../../config/portfolio';

interface PanelEntry {
  heading: string;
  detail: string;
}

export const panelContent: Record<Exclude<PortfolioPanel, 'Contact' | 'Projects' | 'Technical Skills' | 'Achievements'>, PanelEntry[]> = {
  'About Me': [
    { heading: 'Madhav Soni', detail: 'I study Computer Science at BITS Pilani, Goa Campus. I enjoy building software and understanding how the systems underneath it work.' },
  ],
  Leadership: [
    { heading: 'BITS Goa Cubing Society', detail: 'As Chief Coordinator, I coordinate the team, help organize cubing events, and build the campus cubing community.' },
  ],
};
