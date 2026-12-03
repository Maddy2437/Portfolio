import { motion, useReducedMotion } from 'framer-motion';
import { AboutTypewriter, portraitEntrance, useAboutEntrance, useAboutViewport } from './AboutEntrance';
import './About.css';

const assets = import.meta.glob<string>('../../assets/about/*', { eager: true, query: '?url', import: 'default' });
const portrait = assets['../../assets/about/about-portrait.jpeg']
  ?? Object.entries(assets).find(([path]) => /\/portrait\.(jpg|jpeg|png|webp)$/i.test(path))?.[1];

const introduction = "I'm a curious builder, problem solver, and engineering student who enjoys turning ideas into practical solutions. My interests span software engineering, artificial intelligence, and exploring how things work beneath the surface. Beyond technology, I'm passionate about speedcubing and leadership, bringing people together, organizing initiatives, and creating meaningful experiences. I believe in staying curious, learning through experimentation, and turning ideas into something real. For me, growth comes from building, making mistakes, and constantly ";
const closingWords = 'pushing beyond what I already know.';

export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export function About() {
  const reduced = useReducedMotion();
  const viewport = useAboutViewport();
  const intro = useAboutEntrance('intro', viewport, reduced, true);

  return (
    <section className="about-page" id="about-top" aria-labelledby="about-title" ref={intro.animate ? viewport.ref : undefined}>
      <div className="about-editorial">
        <h2 className="about-label" id="about-title"><span>01 —</span> About Me</h2>
        <div className={portrait ? 'about-feature about-feature--portrait' : 'about-feature'}>
          <AboutTypewriter text={introduction} highlight={closingWords}
            pending={!intro.finished} started={intro.started} onComplete={intro.finish} />
          {portrait && (
            <motion.img className="about-portrait" src={portrait} alt="Madhav Soni" loading="lazy" decoding="async"
              variants={portraitEntrance} initial={intro.animate ? 'waiting' : false}
              animate={intro.animate && !intro.started ? 'waiting' : 'arrived'} />
          )}
        </div>
      </div>
    </section>
  );
}
