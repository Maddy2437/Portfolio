import type { OpenPanel } from '../../config/portfolio';
import { HeroContent } from './HeroContent';
import './Hero.css';

export function Hero({ openPanel }: { openPanel: OpenPanel }) {
  return (
    <section className="hero" id="intro" aria-labelledby="hero-title" tabIndex={-1}>
      <HeroContent openPanel={openPanel} />
    </section>
  );
}
