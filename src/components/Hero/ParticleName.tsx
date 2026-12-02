import { useLayoutEffect, useRef, useState } from 'react';
import { createNameParticles } from './nameParticles';

interface ParticleNameProps {
  reducedMotion: boolean;
  onAssembled: () => void;
}

export function ParticleName({ reducedMotion, onAssembled }: ParticleNameProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [animated, setAnimated] = useState(false);

  useLayoutEffect(() => {
    if (reducedMotion || !canvas.current || !window.ResizeObserver || !window.IntersectionObserver) {
      setAnimated(false);
      onAssembled();
      return;
    }
    const cleanup = createNameParticles(canvas.current, onAssembled);
    setAnimated(Boolean(cleanup));
    if (!cleanup) onAssembled();
    return cleanup;
  }, [reducedMotion, onAssembled]);

  return (
    <h1 className="particle-name" id="hero-title" data-animated={animated}>
      <span className="particle-name-text">MADHAV <span>SONI</span></span>
      <canvas ref={canvas} aria-hidden="true" />
    </h1>
  );
}
