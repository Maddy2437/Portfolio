import { motion, useReducedMotion } from 'framer-motion';
import { AboutCardEntrance, AboutTypewriter, portraitEntrance, useAboutEntrance, useAboutViewport } from './AboutEntrance';
import './About.css';

const passions = [
  { title: 'Engineering', copy: 'Building useful software.', icon: 'code', image: 'engineering', href: '#about/projects' },
  { title: 'Artificial Intelligence', copy: 'Exploring local models.', icon: 'brain', image: 'ai', href: '#about/projects/local-llm-experiments' },
  { title: 'Speedcubing', copy: 'Finding faster solves.', icon: 'cube', image: 'cube', href: '#about/leadership' },
  { title: 'Leadership', copy: 'Bringing people together.', icon: 'people', image: 'leadership', href: '#about/leadership' },
];
const principles = [
  { title: 'Curiosity', icon: 'bulb', copy: 'Ask how it works.', detail: 'Follow the question deeper.' },
  { title: 'Execution', icon: 'layers', copy: 'Build a working version.', detail: 'Test it against real needs.' },
  { title: 'Growth', icon: 'growth', copy: 'Learn from each attempt.', detail: 'Apply it to the next one.' },
];
const paths: Record<string, string> = {
  arrow: 'M5 19 19 5M8 5h11v11',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
  brain: 'M12 5c-2-5-8-2-7 2-4 1-4 7-1 8-1 5 6 8 8 3V5Zm0 0c2-5 8-2 7 2 4 1 4 7 1 8 1 5-6 8-8 3M7 9h2m6 4h2m-9 3h1',
  cube: 'm12 2 10 5v10l-10 5-10-5V7l10-5Zm0 10 10-5m-10 5L2 7m10 5v10',
  people: 'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9v-2c0-7 16-7 16 0v2m-1-17c6-1 7 8 1 8m2 2c4 0 4 4 4 7',
  bulb: 'M8 16c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8v2H8v-2Zm1 5h6',
  layers: 'm12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5',
  growth: 'm2 18 7-7 4 4 9-11m-6 0h6v6',
};
function Icon({ name }: { name: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
function Label({ number, children }: { number: string; children: string }) {
  return <p className="about-label">{number} — {children}</p>;
}
const assets = import.meta.glob<string>('../../assets/about/*', { eager: true, query: '?url', import: 'default' });
const portrait = Object.entries(assets).find(([path]) => /\/portrait\.(jpg|jpeg|png|webp)$/i.test(path))?.[1];
const resume = assets['../../assets/about/resume.pdf'];
export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export function About() {
  const reduced = useReducedMotion();
  const introView = useAboutViewport();
  const passionView = useAboutViewport();
  const principleView = useAboutViewport();
  const closingView = useAboutViewport();
  const intro = useAboutEntrance('intro', introView, reduced, true,
    passionView.inView || principleView.inView || closingView.inView);
  const passion = useAboutEntrance('passions', passionView, reduced, intro.finished,
    principleView.inView || closingView.inView);
  const principle = useAboutEntrance('principles', principleView, reduced, passion.finished, closingView.inView);
  const closing = useAboutEntrance('closing', closingView, reduced, principle.finished);
  return <section className="about-page" id="about-top" aria-label="About me">
    <section className="about-intro about-band" ref={introView.ref}>
      <div><Label number="01">ABOUT ME</Label>
        <h1>A little<br /><em>about me.</em></h1>
        <p className="about-lede">A short introduction about who I am, what I do and what keeps me curious.</p>
        <div className="about-actions"><a href="#about/beyond">Get to know me ↓</a>
          {resume ? <a href={resume} target="_blank" rel="noreferrer">Resume <Icon name="arrow" /></a> : <button disabled title="Résumé pending">Resume <Icon name="arrow" /></button>}</div>
      </div>
      <motion.div className="portrait-stage" variants={portraitEntrance}
        initial={intro.animate ? 'waiting' : false} animate={intro.animate && !intro.started ? 'waiting' : 'arrived'}
        onAnimationComplete={definition => {
          if (definition === 'arrived' && intro.started && !intro.finished) intro.finish();
        }}><div className="portrait-frame">
        {portrait ? <img src={portrait} alt="Madhav Soni" /> : <span className="portrait-monogram" aria-label="Portrait pending">MS</span>}
      </div></motion.div>
    </section>
    <section className="about-band about-row" id="beyond" ref={passionView.ref}>
      <div><Label number="02">BEYOND THE CODE</Label><h2>What I’m <br /><em>passionate about.</em></h2></div>
      <div className="passion-grid">{passions.map((card, i) => (
        <AboutCardEntrance key={card.title} index={i} animate={passion.animate} started={passion.started}
          onComplete={i === passions.length - 1 ? passion.finish : undefined}>
          <a className="about-card passion-card" href={card.href}>
            <img src={'/images/passions/' + card.image + '.webp'} alt="" loading="lazy" /><Icon name={card.icon} /><span aria-hidden="true" className="corner-arrow"><Icon name="arrow" /></span>
            <h3>{card.title}</h3><p>{card.copy}</p>
          </a>
        </AboutCardEntrance>
      ))}</div>
    </section>
    <section className="about-band about-row" ref={principleView.ref}><div><Label number="03">WHAT DRIVES ME</Label><h2>My <br /><em>principles.</em></h2></div>
      <div className="principle-grid">{principles.map((card, i) => (
        <AboutCardEntrance key={card.title} index={i} animate={principle.animate} started={principle.started}
          onComplete={i === principles.length - 1 ? principle.finish : undefined}>
          <article className="about-card">
            <Icon name={card.icon} /><h3>{card.title}</h3><p>{card.copy}<br />{card.detail}</p>
          </article>
        </AboutCardEntrance>
      ))}</div>
    </section>
    <section className="about-band about-closing" ref={closingView.ref}><Label number="04">ABOUT ME</Label>
      <blockquote><b aria-hidden="true">//</b>
        <AboutTypewriter text="A curious builder, problem solver and an engineering student who enjoys turning ideas into "
          highlight="real and impactful solutions." pending={!closing.finished} started={closing.started} onComplete={closing.finish} />
      </blockquote>
    </section>
  </section>;
}
