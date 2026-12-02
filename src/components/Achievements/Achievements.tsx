import { motion, useReducedMotion } from 'framer-motion';
import { AboutTypewriter, createDirectionalEntrance, useAboutEntrance, useAboutViewport } from '../About/AboutEntrance';
import { AchievementIcon, SolvedCube } from './AchievementArt';
import './Achievements.css';

const academic = [
  { label: 'JEE Main', value: '98.92', note: 'Percentile', icon: 'target' },
  { label: 'MHT-CET', value: '100', note: 'Percentile', icon: 'cap' },
  { label: 'MHT-CET', value: 'AIR 11', note: 'All India Rank', icon: 'medal' },
  { label: 'Academic Recognition', value: '₹2,00,000', note: 'Cash prize received from my coaching institute.', icon: 'coins' },
] as const;

const cardEntrance = createDirectionalEntrance(width =>
  width <= 650 ? Math.min(width * .23, 130) : width <= 1050 ? width * .6 : width * 1.1,
);
const introText = 'A few milestones and accomplishments that reflect my academic journey, competitive spirit, and leadership experiences.';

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
        <div>
          <p className="achievements-kicker">05 — ACHIEVEMENTS</p>
          <h2 id="achievements-title">Milestones that define <em>my journey.</em></h2>
          <AboutTypewriter text={introText} pending={!entrance.finished} started={entrance.started} onComplete={entrance.finish} />
        </div>
        <div className="achievement-trophy" aria-hidden="true"><AchievementIcon name="trophy" /></div>
      </motion.header>
      <h3 className="achievement-subheading"><AchievementIcon name="cap" />Academic Excellence</h3>
      <ul className="achievement-stats">
        {academic.map(({ label, value, note, icon }, index) => <motion.li key={value} {...cardAnimation} custom={index}>
          <h4><AchievementIcon name={icon} />{label}</h4>
          <strong>{value}</strong>
          <p>{note}</p>
        </motion.li>)}
      </ul>
      <h3 className="achievement-subheading"><AchievementIcon name="people" />Leadership &amp; Initiative</h3>
      <motion.article className="achievement-leadership" {...cardAnimation} custom={academic.length}>
        <div className="achievement-cube-stage"><SolvedCube /></div>
        <div className="achievement-leadership-copy">
          <h4>Founder and Coordinator</h4>
          <p>BITS Goa Cubing Society (BGCS)</p>
        </div>
        <div className="achievement-wordmark" aria-hidden="true">BGCS<span>BITS GOA<br />CUBING SOCIETY</span></div>
      </motion.article>
    </div>
  </section>;
}
