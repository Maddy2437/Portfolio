interface PortfolioLinks {
  github: string;
  linkedIn: string | null;
  email: string;
}

export const links: PortfolioLinks = {
  github: 'https://github.com/Maddy2437',
  linkedIn: null,
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
};

export const workUrl = links.github + '?tab=repositories';
export const contactUrl = 'mailto:' + links.email;

export const navigation = [
  'About Me', 'Projects', 'Leadership', 'Technical Skills', 'Achievements', 'Contact',
] as const;

export type PortfolioPanel = typeof navigation[number];
export type OpenPanel = (panel: PortfolioPanel, trigger: HTMLElement) => void;
