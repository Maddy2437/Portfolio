import { motion, useReducedMotion } from 'framer-motion';
import { HobbyScenery } from './HobbyScenery';
import { HobbyCube } from './HobbyCube';
import { interests } from './interests';
import './Hobbies.css';

export function Hobbies() {
  const reduced = useReducedMotion();

  return <section id="hobbies" className="hobbies" aria-labelledby="hobbies-title">
    <img className="hobby-background" src={import.meta.env.BASE_URL + 'images/hobbies-emerald-horizon.webp'} width="1670" height="941" alt="" loading="lazy" decoding="async" />
    <header className="hobbies-heading">
      <p className="hobbies-kicker">Beyond Academics</p>
      <h2 id="hobbies-title">Interests &amp; <em>Hobbies</em></h2>
      <p>A mix of problem-solving, sports, exploration and creative pursuits that keep me curious, active and balanced.</p>
    </header>
    <div className="hobbies-layout">
      <HobbyScenery />
      <HobbyCube />
      {interests.map((column, side) => <ul key={side} className={`hobby-column hobby-column--${side === 0 ? 'left' : 'right'}`}>
        {column.map(({ name, description }, index) => <li key={name} className="hobby-card">
          <motion.div className="hobby-card-content"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }}
            transition={{ duration: reduced ? 0 : .35, delay: reduced ? 0 : index * .065 + side * .04 }}>
            <h3>{name}</h3>
            <p>{description}</p>
          </motion.div>
        </li>)}
      </ul>)}
    </div>
  </section>;
}
