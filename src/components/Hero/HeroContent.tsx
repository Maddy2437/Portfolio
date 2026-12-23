import { useCallback, useState, useSyncExternalStore } from 'react';
import { ParticleName } from './ParticleName';
import { university, branch, type OpenPanel } from '../../config/portfolio';
import { Button } from '../UI/Button';
import { SocialLinks } from '../UI/SocialLinks';

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

function watchMotionPreference(onChange: () => void) {
  motionPreference.addEventListener('change', onChange);
  return () => motionPreference.removeEventListener('change', onChange);
}

export function HeroContent({ openPanel }: { openPanel: OpenPanel }) {
  const reducedMotion = useSyncExternalStore(watchMotionPreference, () => motionPreference.matches);
  const [assembled, setAssembled] = useState(false);
  const onAssembled = useCallback(() => setAssembled(true), []);
  const revealed = reducedMotion || assembled;

  return (
    <div className="hero-content">
      <ParticleName reducedMotion={reducedMotion} onAssembled={onAssembled} />
      <div className="hero-details" data-revealed={revealed} inert={!revealed}>
        <p className="hero-identity hero-reveal">
          <span>Developer</span> <span>Problem Solver</span> <span>Tech Enthusiast</span>
        </p>
        <p className="hero-intro hero-reveal">
          I’m a {branch} student at {university}. I build software and explore how systems and machine learning work under the hood.
        </p>
        <div className="hero-actions">
          <div className="hero-reveal"><Button variant="primary" opensDialog={false} onClick={event => openPanel('Projects', event.currentTarget)}>
            Explore My Work
          </Button></div>
          <div className="hero-reveal"><Button variant="secondary" opensDialog={false} onClick={event => openPanel('Contact', event.currentTarget)}>
            Get In Touch
          </Button></div>
        </div>
        <div className="hero-socials hero-reveal"><SocialLinks /></div>
      </div>
    </div>
  );
}
