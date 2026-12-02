import { useState, type PointerEvent } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import './PlanetScene.css';

export function PlanetScene() {
  const reduced = useReducedMotion();
  const [illuminated, setIlluminated] = useState(false);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 115, damping: 22 });
  const y = useSpring(targetY, { stiffness: 115, damping: 22 });

  function trackPointer(event: PointerEvent<HTMLButtonElement>) {
    if (reduced || event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    targetX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 24);
    targetY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 18);
  }

  function resetPointer() {
    targetX.set(0);
    targetY.set(0);
  }

  return (
    <div className="planet-scene pointer-events-none select-none" data-illuminated={illuminated}>
      <div className="scene-stars" />
      <div className="scene-overhang" />
      <div className="scene-foreground" />
      <m.img initial={reduced ? false : { scale: 1.018 }} animate={{ scale: 1 }}
        style={reduced ? undefined : { x, y }}
        transition={{ duration: reduced ? 0 : 4.8, ease: 'easeOut' }}
        className="scene-planet" alt="" width="927" height="855" fetchPriority="high"
        src="/images/orbital-planet.webp"
        srcSet="/images/orbital-planet-640.webp 640w, /images/orbital-planet.webp 927w"
        sizes="(max-width: 900px) 100vw, 56vw" />
      <button type="button" className="planet-control" aria-label="Planet illumination"
        aria-pressed={illuminated} onClick={() => setIlluminated(!illuminated)}
        onPointerMove={trackPointer} onPointerLeave={resetPointer}>
        <span aria-hidden="true">{illuminated ? 'Dim planet' : 'Illuminate planet'}</span>
      </button>
    </div>
  );
}
