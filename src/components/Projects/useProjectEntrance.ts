import { useLayoutEffect, useRef } from 'react';
import { animate, type AnimationPlaybackControls } from 'framer-motion';

type Entrance = 'featured' | 'resonance';
const played = new Set<Entrance>();
const arrivalEase = [0.12, 0.82, 0.24, 1] as const;
const miniature = .125;
const orbitSeconds = 1;
const arrivalSeconds = .56;

function orbitPaths(grid: HTMLElement, cards: HTMLElement[]) {
  const stage = grid.getBoundingClientRect();
  const bounds = cards.map(card => card.getBoundingClientRect());
  const stacked = Math.abs(bounds[0].left - bounds[1].left) < 1;
  const order = stacked ? [0, 1, 2, 3] : [0, 3, 1, 2];
  const compact = stage.width < 600;
  const radius = Math.min(compact ? 60 : 122, stage.width * (compact ? .15 : .09));
  const centerX = stage.left + stage.width / 2;
  const idealY = stage.top + (stacked ? bounds[0].height * .51 : stage.height / 2);
  const centerY = Math.max(Math.max(stage.top, 76) + radius, Math.min(idealY, window.innerHeight - radius - 32));

  return bounds.map((rect, index) => {
    const duration = orbitSeconds + order.indexOf(index) * arrivalSeconds;
    const steps = Math.ceil(duration * 24);
    const frames = Array.from({ length: steps + 1 }, (_, step) => {
      const phase = -Math.PI / 2 + index * Math.PI / 2 + (step / steps) * duration * Math.PI * 1.5;
      const x = centerX + radius * Math.cos(phase) - (rect.left + rect.width / 2);
      const y = centerY + radius * Math.sin(phase) - (rect.top + rect.height / 2);
      return `translate3d(${x}px, ${y}px, 0) scale(${miniature})`;
    });
    return { duration, frames };
  });
}

export function useProjectEntrance<T extends HTMLElement>(entrance: Entrance) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!root || played.has(entrance) || preference.matches || typeof IntersectionObserver === 'undefined') return;

    const featured = entrance === 'featured';
    const trigger = root.querySelector(featured ? '.showcase-orbit-trigger' : 'h2');
    const targets = Array.from(root.querySelectorAll<HTMLElement>(featured ? '.showcase-card' : '.showcase-art'));
    if (!trigger || (featured ? targets.length !== 4 : targets.length === 0)) return;

    const controls: AnimationPlaybackControls[] = [];
    let active = true;
    const originalWidth = window.innerWidth;
    const resize = () => {
      if (window.innerWidth !== originalWidth) finish();
    };

    function finish() {
      if (!active) return;
      active = false;
      observer.disconnect();
      root?.removeEventListener('focusin', skip);
      window.removeEventListener('resize', resize);
      preference.removeEventListener('change', skip);
      controls.forEach(control => control.stop());
      for (const target of targets) {
        target.style.removeProperty('transform');
        target.style.removeProperty('opacity');
        target.style.removeProperty('z-index');
        target.style.removeProperty('filter');
      }
      if (root) delete root.dataset.projectEntrance;
    }

    function skip() {
      played.add(entrance);
      finish();
    }

    async function play() {
      if (!root) return;
      if (featured) {
        const paths = orbitPaths(root, targets);
        targets.forEach((target, index) => {
          target.style.transform = paths[index].frames[0];
          target.style.zIndex = String(index + 1);
        });
        root.dataset.projectEntrance = 'playing';

        await Promise.all(targets.map(async (target, index) => {
          const { duration, frames } = paths[index];
          const orbit = animate(target, { transform: frames }, { duration, ease: 'linear' });
          controls.push(orbit);
          await orbit;
          if (!active) return;

          target.style.zIndex = String(targets.length + 1);
          const arrival = animate(target, { transform: [frames[frames.length - 1], 'translate3d(0, 0, 0) scale(1)'] },
            { duration: arrivalSeconds, ease: arrivalEase });
          controls.push(arrival);
          await arrival;
          if (active) target.style.removeProperty('z-index');
        }));
      } else {
        const offset = window.innerWidth <= 650 ? 24 : 70;
        const initial = `translate3d(${offset}px, 18px, 0) scale(.42)`;
        // The light-only palette supplies the entrance glow; dark retains the original color.
        const glow = getComputedStyle(root).getPropertyValue('--light-accent').trim() || '#00e6a0';
        root.dataset.projectEntrance = 'playing';
        await Promise.all(targets.map(async screen => {
          screen.style.transform = initial;
          screen.style.opacity = '0';
          const reveal = animate(screen, {
            transform: [initial, 'translate3d(0, 0, 0) scale(1)'],
            opacity: [0, 1],
            filter: [`drop-shadow(0 0 17px ${glow}5e)`, `drop-shadow(0 0 0px ${glow}00)`],
          }, { delay: .5, duration: .58, ease: arrivalEase });
          controls.push(reveal);
          await reveal;
        }));
      }
    }

    const observer = new IntersectionObserver(entries => {
      const reachedTrigger = entries.some(entry => entry.target === trigger && entry.isIntersecting);
      const jumpedIntoGrid = featured && trigger.getBoundingClientRect().bottom <= 60
        && root.getBoundingClientRect().bottom > 60
        && root.getBoundingClientRect().top < window.innerHeight - 48;
      if (!active || (!reachedTrigger && !jumpedIntoGrid)) return;
      observer.disconnect();
      played.add(entrance);
      void play().then(finish, finish);
    }, { rootMargin: '-60px 0px -48px 0px', threshold: .1 });

    root.dataset.projectEntrance = 'waiting';
    observer.observe(trigger);
    if (featured) observer.observe(root);
    root.addEventListener('focusin', skip);
    window.addEventListener('resize', resize);
    preference.addEventListener('change', skip);
    return finish;
  }, [entrance]);

  return ref;
}
