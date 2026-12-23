import { motion, useReducedMotion } from 'framer-motion';
import { createDirectionalEntrance, useAboutEntrance, useAboutViewport } from '../About/AboutEntrance';
import './Achievements.css';

const groups = [
  {
    title: 'Academic Achievements',
    entries: [
      ['JEE Main', 'Percentile: 98.92%'],
      ['MHT-CET 2024', '100 percentile'],
      ['Class XII', 'Percentage: 97.60%'],
      ['Class X', 'Percentage: 98.20%'],
      ['MHT-CET Rank', '11th rank across Maharashtra'],
    ],
  },
  {
    title: 'Awards & Recognition',
    entries: [['₹2,00,000 Cash Prize', 'Awarded by my coaching institute for my performance in MHT-CET.']],
  },
  {
    title: 'Experience & Leadership',
    entries: [
      ['Full-Stack Development Intern — Resonance Digital LLP', 'May–July 2026 (2 months). Built responsive service pages, reusable layouts and navigation with React, TypeScript, React Router and Tailwind CSS; integrated validated EmailJS forms and responsive Cloudinary media; deployed using Git and Vercel.'],
      ['Founder & Chief Coordinator — BGCS', 'Founded the BITS Goa Cubing Society (BGCS) in October 2026, built a community of 100+ interested members, formed the team and coordinated administration, finance and logistics. Planning Cubestorm, the flagship speedcubing event.'],
    ],
  },
] as const;

const cardEntrance = createDirectionalEntrance(width =>
  width <= 650 ? Math.min(width * .23, 130) : width <= 1050 ? width * .6 : width * 1.1,
);
const introText = 'Academic milestones, recognitions and leadership that define my journey.';

export function Achievements() {
  const reduced = useReducedMotion();
  const viewport = useAboutViewport();
  const entrance = useAboutEntrance('achievements', viewport, reduced, true);
  const cardAnimation = {
    variants: cardEntrance,
    initial: entrance.animate ? 'waiting' as const : false as const,
    animate: !entrance.animate || entrance.started ? 'arrived' as const : 'waiting' as const,
  };

  return <section ref={entrance.animate ? viewport.ref : undefined} id="achievements" className="achievements" aria-labelledby="achievements-title">
    <div className="achievements-inner">
      <header className="achievements-heading">
        <p className="achievements-kicker"><span>05 —</span> ACHIEVEMENTS</p>
        <h2 id="achievements-title">Achievements &amp; <em>Awards</em></h2>
        <p className="achievements-intro">{introText}</p>
      </header>
      <div className="achievement-panels">
        {groups.map(({ title, entries }, index) => (
          <motion.article key={title} className="achievement-panel" {...cardAnimation} custom={index}>
            <h3 className={title === 'Experience & Leadership' ? 'achievement-subheading' : undefined}>{title}</h3>
            <ul>
              {entries.map(([label, detail]) => (
                <li key={label}>
                  <h4>{label}</h4>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  </section>;
}
