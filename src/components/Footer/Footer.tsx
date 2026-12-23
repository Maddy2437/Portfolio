import { motion, useReducedMotion } from 'framer-motion';
import { contactUrl, phoneUrl, linkedInProfile, links } from '../../config/portfolio';
import { ContactIcon, type ContactIconName } from '../Contact/ContactIcon';
import './Footer.css';

const sections = [
  ['Home', 'intro'], ['About', 'about'], ['Projects', 'projects'],
  ['Technical Skills', 'technical-skills'], ['Achievements', 'achievements'],
  ['Interests', 'hobbies'], ['Contact', 'contact'],
] as const;

const profiles: { label: string; icon: ContactIconName; href: string }[] = [
  { label: 'GitHub', icon: 'github', href: links.github },
  { label: 'LinkedIn', icon: 'linkedin', href: links.linkedIn ?? linkedInProfile },
  { label: 'LeetCode', icon: 'leetcode', href: 'https://leetcode.com/u/Maddy2437' },
  { label: 'Codeforces', icon: 'codeforces', href: 'https://codeforces.com/profile/Maddy2437' },
  { label: 'Email', icon: 'email', href: contactUrl },
  { label: 'Phone', icon: 'phone', href: phoneUrl },
];

export function Footer({ onNavigate }: { onNavigate: (section: string) => void }) {
  const reducedMotion = useReducedMotion();

  return (
    <footer id="footer" className="portfolio-footer">
      <motion.div
        className="footer-content"
        initial={reducedMotion ? false : { opacity: .65 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: .15 }}
        transition={{ duration: reducedMotion ? 0 : .42 }}
      >
        <div className="footer-row">
          <div className="footer-brand">
            <p className="footer-name">Madhav <span>Soni</span></p>
            <p className="footer-tagline">Building at the intersection of code, systems and intelligence.</p>
          </div>
          <nav aria-label="Footer" className="footer-navigation">
            {sections.map(([label, section]) => (
              <a key={section} href={'#' + section} onClick={event => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onNavigate(section);
              }}>{label}</a>
            ))}
          </nav>
          <ul className="footer-socials" aria-label="Social and contact links">
            {profiles.map(({ label, icon, href }) => (
              <li key={label}>
                <a href={href} aria-label={label} target={href.startsWith('https://') ? '_blank' : undefined}
                  rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined}><ContactIcon name={icon} /></a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </footer>
  );
}
