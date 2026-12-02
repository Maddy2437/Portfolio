import { motion, useReducedMotion } from 'framer-motion';
import { HobbyCube } from './HobbyCube';
import { interests } from './interests';
import './Hobbies.css';

export function Hobbies() {
  const reduced = useReducedMotion();

  return <section id="hobbies" className="hobbies" aria-labelledby="hobbies-title">
    <header className="hobbies-heading">
      <p className="hobbies-kicker">06 — BEYOND THE SCREEN</p>
      <h2 id="hobbies-title">Things I enjoy <em>outside of code.</em></h2>
      <p>Beyond building software, I enjoy exploring new challenges, staying active, and discovering new experiences.</p>
    </header>
    <div className="hobbies-layout">
      <HobbyCube />
      {interests.map((column, side) => <ul key={side} className={`hobby-column hobby-column--${side === 0 ? 'left' : 'right'}`}>
        {column.map(({ name, description }, index) => <motion.li key={name} className="hobby-card">
          <motion.div className="hobby-card-content"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }}
            transition={{ duration: reduced ? 0 : .35, delay: reduced ? 0 : index * .065 + side * .04 }}>
            <h3>{name}</h3>
            <p>{description}</p>
          </motion.div>
        </motion.li>)}
      </ul>)}
    </div>
  </section>;
}
