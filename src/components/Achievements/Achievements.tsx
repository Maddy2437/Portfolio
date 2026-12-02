import { motion, useReducedMotion } from 'framer-motion';
import { AchievementIcon, SolvedCube } from './AchievementArt';
import './Achievements.css';

const academic = [
  { label: 'JEE Main', value: '98.92', note: 'Percentile', icon: 'target' },
  { label: 'MHT-CET', value: '100', note: 'Percentile', icon: 'cap' },
  { label: 'MHT-CET', value: 'AIR 11', note: 'All India Rank', icon: 'medal' },
  { label: 'Academic Recognition', value: '₹2,00,000', note: 'Cash prize received from my coaching institute.', icon: 'coins' },
] as const;

export function Achievements() {
  const reduced = useReducedMotion();
  const reveal = (index = 0) => ({
    initial: reduced ? false as const : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .2 },
    transition: { duration: reduced ? 0 : .38, delay: reduced ? 0 : index * .065 },
  });

  return <section id="achievements" className="achievements" aria-labelledby="achievements-title">
    <div className="achievements-inner">
      <motion.header className="achievements-heading" {...reveal()}>
        <div>
          <p className="achievements-kicker">05 — ACHIEVEMENTS</p>
          <h2 id="achievements-title">Milestones that define <em>my journey.</em></h2>
          <p>A few milestones and accomplishments that reflect my academic journey, competitive spirit, and leadership experiences.</p>
        </div>
        <div className="achievement-trophy" aria-hidden="true"><AchievementIcon name="trophy" /></div>
      </motion.header>
      <h3 className="achievement-subheading"><AchievementIcon name="cap" />Academic Excellence</h3>
      <ul className="achievement-stats">
        {academic.map(({ label, value, note, icon }, index) => <motion.li key={value} {...reveal(index)}>
          <h4><AchievementIcon name={icon} />{label}</h4>
          <strong>{value}</strong>
          <p>{note}</p>
        </motion.li>)}
      </ul>
      <h3 className="achievement-subheading"><AchievementIcon name="people" />Leadership &amp; Initiative</h3>
      <motion.article className="achievement-leadership" {...reveal()}>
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
