interface PortfolioLinks {
  github: string;
  linkedIn: string | null;
  email: string;
}

export const contactEmail = 'madhavsoni24@gmail.com';
export const linkedInProfile = 'https://www.linkedin.com/in/madhav-soni';

export const links: PortfolioLinks = {
  github: 'https://github.com/Maddy2437',
  linkedIn: import.meta.env.VITE_LINKEDIN_URL || linkedInProfile,
  email: import.meta.env.VITE_CONTACT_EMAIL || contactEmail,
};

export const workUrl = links.github + '?tab=repositories';
export const contactUrl = 'mailto:' + links.email;

export const navigation = [
  'About Me', 'Projects', 'Leadership', 'Technical Skills', 'Achievements', 'Hobbies', 'Contact',
] as const;

export type PortfolioPanel = typeof navigation[number];
export type OpenPanel = (panel: PortfolioPanel, trigger: HTMLElement) => void;
