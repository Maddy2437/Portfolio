import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import portrait from '../../assets/interests/portrait.webp';
import { HobbyScenery } from './HobbyScenery';
import { interests } from './interests';
import './Hobbies.css';

const names = interests.flatMap(column => column.map(interest => interest.name));
for (let i = names.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [names[i], names[j]] = [names[j], names[i]];
}
let revealStarted = false;

const portraitDuration = .55;
const headingDelay = portraitDuration + .12;
const cardDelay = headingDelay + .35;

const portraitReveal: Variants = {
  waiting: { opacity: 0, y: 12 },
  revealed: { opacity: 1, y: 0, transition: { duration: portraitDuration, ease: 'easeOut' } },
};

const contentReveal: Variants = {
  waiting: { opacity: 0, y: 5 },
  revealed: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: cardDelay + .5 + index * .25, duration: .22, ease: 'easeOut' },
  }),
};

export function Hobbies() {
  const reduced = useReducedMotion();
  const [eligible] = useState(() => !revealStarted && typeof IntersectionObserver !== 'undefined');
  const [imageReady, setImageReady] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  const animate = eligible && !reduced;
  const inView = useInView(image, { once: true, amount: .12, margin: '-60px 0px 0px 0px' });
  const started = inView && imageReady;
  const phase = started ? 'revealed' : 'waiting';

  useEffect(() => {
    if (image.current?.complete) setImageReady(true);
  }, []);

  useEffect(() => {
    if (animate && started) revealStarted = true;
  }, [animate, started]);

  return <section id="hobbies" className="hobbies" aria-labelledby="hobbies-title">
    <motion.header className="hobbies-heading"
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: !animate || started ? 1 : 0 }}
      transition={{ duration: animate ? .33 : 0, delay: animate ? headingDelay : 0 }}>
      <p className="hobbies-kicker">Beyond Academics</p>
      <h2 id="hobbies-title">Interests &amp; <em>Hobbies</em></h2>
      <p>A mix of problem-solving, sports, exploration and creative pursuits that keep me curious, active and balanced.</p>
    </motion.header>
    <div className="hobbies-layout">
      <HobbyScenery visible={!animate || started} delay={animate ? cardDelay : 0} />
      <motion.img ref={image} className="hobby-portrait" src={portrait} alt="Madhav Soni"
        variants={portraitReveal} initial={animate ? 'waiting' : false} animate={animate ? phase : 'revealed'}
        onLoad={() => setImageReady(true)} onError={() => setImageReady(true)} />
      {interests.map((column, side) => <ul key={side} className={`hobby-column hobby-column--${side === 0 ? 'left' : 'right'}`}>
        {column.map(({ name, description }) => (
          <motion.li key={name} className="hobby-card"
            initial={animate ? { opacity: 0 } : false}
            animate={{ opacity: !animate || started ? 1 : 0 }}
            transition={{ duration: animate ? .34 : 0, delay: animate ? cardDelay : 0 }}>
            <motion.div className="hobby-card-content" variants={contentReveal} custom={names.indexOf(name)}
              initial={animate ? 'waiting' : false} animate={animate ? phase : 'revealed'}>
              <h3>{name}</h3>
              <p>{description}</p>
            </motion.div>
          </motion.li>
        ))}
      </ul>)}
    </div>
  </section>;
}
