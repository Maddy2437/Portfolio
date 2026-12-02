import { motion, useReducedMotion } from 'framer-motion';
import { contactEmail, linkedInProfile, links } from '../../config/portfolio';
import { ContactIcon, type ContactIconName } from './ContactIcon';
import { ContactForm } from './ContactForm';
import './Contact.css';

const assets = import.meta.glob<string>('../../assets/about/resume.pdf', { eager: true, query: '?url', import: 'default' });
const resumeUrl = import.meta.env.VITE_RESUME_URL?.trim() || assets['../../assets/about/resume.pdf'];

const profiles: { label: string; icon: ContactIconName; url: string }[] = [
  { label: 'Email', icon: 'email', url: 'mailto:' + contactEmail },
  { label: 'LinkedIn', icon: 'linkedin', url: linkedInProfile },
  { label: 'GitHub', icon: 'github', url: links.github },
  { label: 'LeetCode', icon: 'leetcode', url: 'https://leetcode.com/u/Maddy2437' },
  { label: 'Codeforces', icon: 'codeforces', url: 'https://codeforces.com/profile/Maddy2437' },
];

export function Contact() {
  const reduced = useReducedMotion();
  function entrance(delay: number) {
    return {
      initial: reduced ? false as const : { opacity: 0, y: 14 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: .12 },
      transition: { duration: reduced ? 0 : .45, delay: reduced ? 0 : delay },
    };
  }

  const resumeLabel = <><ContactIcon name="download" />Download Resume<ContactIcon name="external" /></>;

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-grid-texture" aria-hidden="true" />
      <div className="contact-grid">
        <motion.div className="contact-summary" {...entrance(0)}>
          <p className="contact-label">07 — CONTACT</p>
          <h2 id="contact-title">Let’s Build<br />Something <em>Together.</em></h2>
          <p className="contact-lede">Have a project idea, collaboration opportunity, or just want to chat about tech, cubing or anything else? I’d love to hear from you!</p>
          <ul className="contact-profiles">
            {profiles.map(({ label, icon, url }) => (
              <li key={label}>
                <a href={url} target={icon === 'email' ? undefined : '_blank'} rel={icon === 'email' ? undefined : 'noopener noreferrer'}>
                  <span className={`contact-icon contact-icon--${icon}`}><ContactIcon name={icon} /></span>
                  <span className="contact-profile-copy">
                    <strong>{label}</strong><span>{url.replace(/^(mailto:|https:\/\/(www\.)?)/, '')}</span>
                  </span>
                  <span className="contact-external"><ContactIcon name="external" /></span>
                </a>
              </li>
            ))}
          </ul>
          {resumeUrl
            ? <a className="contact-cta contact-resume" href={resumeUrl} download>{resumeLabel}</a>
            : <button className="contact-cta contact-resume" type="button" disabled aria-label="Download Resume (currently unavailable)" title="Resume currently unavailable">{resumeLabel}</button>}
        </motion.div>
        <motion.div className="contact-form-wrap" {...entrance(.12)}><ContactForm /></motion.div>
      </div>
    </section>
  );
}
