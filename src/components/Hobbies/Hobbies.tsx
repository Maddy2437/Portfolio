import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { HobbyScenery } from './HobbyScenery';
import { HobbyCube } from './HobbyCube';
import { interests } from './interests';
import './Hobbies.css';

const names = interests.flatMap(column => column.map(interest => interest.name));
for (let i = names.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [names[i], names[j]] = [names[j], names[i]];
}
const revealOrder = new Map(names.map((name, index) => [name, index]));
let revealStarted = false;

const contentReveal: Variants = {
  waiting: { opacity: 0, y: 5 },
  revealed: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: .5 + index * .25, duration: .22, ease: 'easeOut' },
  }),
};

export function Hobbies() {
  const reduced = useReducedMotion();
  const [eligible] = useState(() => !revealStarted && typeof IntersectionObserver !== 'undefined');
  const animate = eligible && !reduced;
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { once: true, margin: '-60px 0px 0px 0px' });
  useEffect(() => {
    if (animate && inView) revealStarted = true;
  }, [animate, inView]);

  return <section ref={animate ? section : undefined} id="hobbies" className="hobbies" aria-labelledby="hobbies-title">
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
        {column.map(({ name, description }) => <li key={name} className="hobby-card">
          <motion.div className="hobby-card-content" variants={contentReveal} custom={revealOrder.get(name)}
            initial={animate ? 'waiting' : false} animate={animate && !inView ? 'waiting' : 'revealed'}>
            <h3>{name}</h3>
            <p>{description}</p>
          </motion.div>
        </li>)}
      </ul>)}
    </div>
  </section>;
}
