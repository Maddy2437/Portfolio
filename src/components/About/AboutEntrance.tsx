import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';

type Sequence = 'intro' | 'passions' | 'principles';
const played = new Set<Sequence>();
const easeOut = [0.12, 0.82, 0.24, 1] as const;

export function useAboutEntrance(sequence: Sequence, reduced: boolean | null) {
  const ref = useRef<HTMLElement>(null);
  const [eligible] = useState(() => !played.has(sequence) && typeof IntersectionObserver !== 'undefined');
  const inView = useInView(ref, { once: true, amount: .12, margin: '-60px 0px 0px 0px' });
  const animate = eligible && !reduced;

  useEffect(() => {
    if (inView || reduced) played.add(sequence);
  }, [inView, reduced, sequence]);

  return { ref, animate, inView };
}

export const portraitEntrance: Variants = {
  waiting: { x: '22%', scale: .96, opacity: 0 },
  arrived: { x: 0, scale: 1, opacity: 1, transition: { duration: .38, ease: easeOut } },
};

const cardEntrance: Variants = {
  waiting: (index: number) => ({
    x: (index % 2 === 0 ? -1 : 1) * (window.innerWidth <= 650
      ? Math.min(window.innerWidth * .23, 130)
      : window.innerWidth),
    opacity: 0,
  }),
  arrived: (index: number) => ({
    x: 0, opacity: 1,
    transition: { duration: .55, delay: index * .5, ease: easeOut },
  }),
};

export function AboutCardEntrance({ index, animate, inView, children }: {
  index: number;
  animate: boolean;
  inView: boolean;
  children: ReactNode;
}) {
  const slot = useRef<HTMLDivElement>(null);

  if (!animate) return <>{children}</>;
  return (
    <div className="about-card-slot" ref={slot} data-entering="">
      <motion.div
        className="about-card-slide"
        custom={index}
        variants={cardEntrance}
        initial="waiting"
        animate={inView ? 'arrived' : 'waiting'}
        onAnimationComplete={definition => {
          if (definition === 'arrived') slot.current?.removeAttribute('data-entering');
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function AboutIntroduction({ text, animate, inView }: {
  text: string;
  animate: boolean;
  inView: boolean;
}) {
  const visual = useRef<HTMLSpanElement>(null);
  const [complete, setComplete] = useState(false);
  const pending = animate && !complete;

  useEffect(() => {
    const output = visual.current;
    if (!pending || !inView || !output) return;
    const characters = Array.from(text);
    let index = 0;
    let next = 0;
    let frame = 0;

    function type(now: number) {
      if (now >= next && output) {
        index += 1;
        output.textContent = characters.slice(0, index).join('');
        if (index >= characters.length) {
          setComplete(true);
          return;
        }
        const last = characters[index - 1];
        next = now + (/[,.!?]/.test(last) ? 105 : 22 + Math.random() * 20);
      }
      frame = requestAnimationFrame(type);
    }

    frame = requestAnimationFrame(type);
    return () => cancelAnimationFrame(frame);
  }, [inView, pending, text]);

  return (
    <p className="about-lede about-typing" data-pending={pending || undefined}>
      <span className="about-typing-copy">{text}</span>
      {pending && inView && (
        <span className="about-typing-visual" aria-hidden="true"><span ref={visual} /></span>
      )}
    </p>
  );
}
