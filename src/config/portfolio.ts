interface PortfolioLinks {
  github: string;
  linkedIn: string | null;
  email: string;
}

export const contactEmail = 'f20240517@goa.bits-pilani.ac.in';
export const contactPhone = '+91 9307952557';
export const phoneUrl = 'tel:' + contactPhone.replace(/\s/g, '');
export const university = 'BITS Pilani, K. K. Birla Goa Campus';
export const branch = 'Computer Science and Engineering';
export const linkedInProfile = 'https://www.linkedin.com/in/madhav-pawankumar-soni-923517329/';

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
