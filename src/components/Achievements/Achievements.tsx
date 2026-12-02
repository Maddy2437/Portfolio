import { motion, useReducedMotion } from 'framer-motion';
import { AboutTypewriter, createDirectionalEntrance, useAboutEntrance, useAboutViewport } from '../About/AboutEntrance';
import './Achievements.css';

const groups = [
  {
    title: 'Academic Achievements',
    entries: [
      ['JEE Main', 'Percentile: 98.92%'],
      ['MHT-CET', 'Percentile: 100.00%'],
      ['Class XII', 'Percentage: 97.60%'],
      ['Class X', 'Percentage: 98.20%'],
      ['MHT-CET Rank', 'All India Rank: 11'],
    ],
  },
  {
    title: 'Awards & Recognition',
    entries: [['₹2,00,000 Cash Prize', 'Awarded by my coaching institute for my performance in MHT-CET.']],
  },
  {
    title: 'Leadership & Initiatives',
    entries: [['Founder & Coordinator — BGCS', 'Founded the BITS Goa Cubing Society (BGCS) to build a vibrant speedcubing community on campus.']],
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
    animate: entrance.finished ? 'arrived' as const : 'waiting' as const,
  };

  return <section ref={entrance.animate ? viewport.ref : undefined} id="achievements" className="achievements" aria-labelledby="achievements-title">
    <div className="achievements-inner">
      <motion.header className="achievements-heading"
        initial={entrance.animate ? { opacity: 0, y: 14 } : false}
        animate={!entrance.animate || entrance.started ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: entrance.animate ? .38 : 0, ease: 'easeOut' }}>
        <p className="achievements-kicker"><span>05 —</span> ACHIEVEMENTS</p>
        <h2 id="achievements-title">Achievements &amp; <em>Awards</em></h2>
        <AboutTypewriter text={introText} pending={!entrance.finished} started={entrance.started} onComplete={entrance.finish} />
      </motion.header>
      <div className="achievement-panels">
        {groups.map(({ title, entries }, index) => (
          <motion.article key={title} className="achievement-panel" {...cardAnimation} custom={index}>
            <h3>{title}</h3>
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
