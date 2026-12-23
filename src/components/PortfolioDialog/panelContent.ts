import { university, branch, type PortfolioPanel } from '../../config/portfolio';

interface PanelEntry {
  heading: string;
  detail: string;
}

export const panelContent: Record<Exclude<PortfolioPanel, 'Contact' | 'Projects' | 'Technical Skills' | 'Achievements' | 'Leadership' | 'Hobbies'>, PanelEntry[]> = {
  'About Me': [
    { heading: 'Madhav Soni', detail: `I study ${branch} at ${university}. I enjoy building software and understanding how the systems underneath it work.` },
  ],
};
