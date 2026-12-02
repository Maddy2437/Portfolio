import { motion } from 'framer-motion';
import { contactEmail, linkedInProfile, links } from '../../config/portfolio';
import { ContactIcon, type ContactIconName } from './ContactIcon';
import { ContactForm } from './ContactForm';
import { useContactEntrance } from './useContactEntrance';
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
  const entrance = useContactEntrance();

  const resumeLabel = <><ContactIcon name="download" />Download Resume<ContactIcon name="external" /></>;

  return (
    <section ref={entrance.ref} onFocusCapture={entrance.skip} className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-grid-texture" aria-hidden="true" />
      <div className="contact-grid">
        <div className="contact-summary">
          <motion.p className="contact-label" {...entrance.item(0)}>07 — CONTACT</motion.p>
          <motion.h2 id="contact-title" {...entrance.item(0)}>Let’s Build<br />Something <em>Together.</em></motion.h2>
          <motion.p className="contact-lede" {...entrance.item(1)}>Have a project idea, collaboration opportunity, or just want to chat about tech, cubing or anything else? I’d love to hear from you!</motion.p>
          <ul className="contact-profiles">
            {profiles.map(({ label, icon, url }, index) => (
              <motion.li key={label} {...entrance.item(2 + index)}>
                <a href={url} target={icon === 'email' ? undefined : '_blank'} rel={icon === 'email' ? undefined : 'noopener noreferrer'}>
                  <span className={`contact-icon contact-icon--${icon}`}><ContactIcon name={icon} /></span>
                  <span className="contact-profile-copy">
                    <strong>{label}</strong><span>{url.replace(/^(mailto:|https:\/\/(www\.)?)/, '')}</span>
                  </span>
                  <span className="contact-external"><ContactIcon name="external" /></span>
                </a>
              </motion.li>
            ))}
          </ul>
          {resumeUrl
            ? <motion.a className="contact-cta contact-resume" {...entrance.item(2 + profiles.length)} href={resumeUrl} download>{resumeLabel}</motion.a>
            : <motion.button className="contact-cta contact-resume" {...entrance.item(2 + profiles.length)} type="button" disabled aria-label="Download Resume (currently unavailable)" title="Resume currently unavailable">{resumeLabel}</motion.button>}
        </div>
        <div className="contact-form-wrap"><ContactForm entrance={entrance.item} start={3 + profiles.length} /></div>
      </div>
    </section>
  );
}
