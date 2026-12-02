import { links } from '../../config/portfolio';
import './SocialLinks.css';

export function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.59 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.14a10.65 10.65 0 0 1 5.57 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.12 2.95.71.78 1.14 1.77 1.14 2.99 0 4.27-2.61 5.21-5.1 5.49.4.35.76 1.02.76 2.06V22c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z"/>
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.6 2H3.4A1.4 1.4 0 0 0 2 3.4v17.2A1.4 1.4 0 0 0 3.4 22h17.2a1.4 1.4 0 0 0 1.4-1.4V3.4A1.4 1.4 0 0 0 20.6 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.7c0-1.13-.02-2.55-1.55-2.55-1.57 0-1.81 1.22-1.81 2.47V19h-3V9.5h2.87v1.3h.04c.4-.75 1.38-1.55 2.84-1.55 3.03 0 3.61 1.99 3.61 4.58V19Z"/>
    </svg>
  );
}

export function SocialLinks() {
  const linkedInLabel = <><LinkedInIcon /><span>LinkedIn</span></>;
  return (
    <div className="social-links" aria-label="Social profiles" role="group">
      <a className="social-link" href={links.github} target="_blank" rel="noopener noreferrer">
        <GitHubIcon /><span>GitHub</span>
      </a>
      <span className="social-divider" aria-hidden="true" />
      {links.linkedIn ? (
        <a className="social-link" href={links.linkedIn} target="_blank" rel="noopener noreferrer">{linkedInLabel}</a>
      ) : (
        <span className="social-link" role="link" aria-disabled="true" title="LinkedIn profile coming soon">
          {linkedInLabel}
        </span>
      )}
    </div>
  );
}
