import type { OpenPanel } from '../../config/portfolio';
import { LazyMotion, domAnimation } from 'framer-motion';
import { HeroContent } from './HeroContent';
import { PlanetScene } from './PlanetScene';
import './Hero.css';

export function Hero({ openPanel }: { openPanel: OpenPanel }) {
  return (
    <LazyMotion features={domAnimation}>
    <section className="hero" id="intro" aria-labelledby="hero-title" tabIndex={-1}>
      <HeroContent openPanel={openPanel} />
      <PlanetScene />
    </section>
    </LazyMotion>
  );
}
