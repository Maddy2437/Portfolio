import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion, type Variants } from 'framer-motion';

let played = false;

const variants: Variants = {
  waiting: { opacity: 0, translate: '-20px 0px' },
  arrived: (index: number) => ({
    opacity: 1,
    translate: '0px 0px',
    transition: { duration: .55, delay: index * .225, ease: [.2, .75, .25, 1] },
    transitionEnd: { translate: 'none' },
  }),
};

export function useContactEntrance() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [eligible] = useState(() => !played && typeof IntersectionObserver !== 'undefined');
  const [skipped, setSkipped] = useState(false);
  const animate = eligible && !reduced && !skipped;
  const inView = useInView(section, { once: true, margin: '-60px 0px -32px 0px' });

  useEffect(() => {
    if (animate && inView) played = true;
  }, [animate, inView]);

  function skip() {
    if (!animate) return;
    played = true;
    setSkipped(true);
  }

  return {
    ref: animate ? section : undefined,
    skip,
    item(index: number) {
      return {
        'data-contact-reveal': '',
        variants,
        custom: index,
        initial: animate ? 'waiting' as const : false as const,
        animate: animate ? (inView ? 'arrived' as const : 'waiting' as const) : { opacity: 1, translate: 'none', transition: { duration: 0 } },
      };
    },
  };
}

export type ContactEntranceItem = ReturnType<typeof useContactEntrance>['item'];
