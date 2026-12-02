import { m, useReducedMotion } from 'framer-motion';
import { TypedName } from './TypedName';
import type { OpenPanel } from '../../config/portfolio';
import { Button } from '../UI/Button';
import { SocialLinks } from '../UI/SocialLinks';

export function HeroContent({ openPanel }: { openPanel: OpenPanel }) {
  const reduced = useReducedMotion();
  function entrance(delay: number) {
    return {
      initial: reduced ? false as const : { opacity: 0.85, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: reduced ? 0 : delay, duration: reduced ? 0 : 0.44 },
    };
  }
  return (
    <div className="hero-content">
      <TypedName />
      <m.p {...entrance(.68)} className="affiliation">BITS Pilani, Goa Campus</m.p>
      <m.p {...entrance(.86)} className="tagline">
        Building at the intersection of<br />
        <strong>code</strong>, <strong>systems</strong> and <strong>intelligence</strong>.
      </m.p>
      <div className="hero-actions">
        <m.div {...entrance(1.06)}><Button variant="primary" opensDialog={false} onClick={event => openPanel('Projects', event.currentTarget)}>
          Explore my work
          <svg viewBox="0 0 24 16" fill="none" aria-hidden="true">
            <path d="M2 8h19m-7-6 7 6-7 6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </Button></m.div>
        <m.div {...entrance(1.18)}><Button variant="secondary" onClick={event => openPanel('Contact', event.currentTarget)}>Get in touch</Button></m.div>
      </div>
      <m.div {...entrance(1.3)}><SocialLinks /></m.div>
    </div>
  );
}
