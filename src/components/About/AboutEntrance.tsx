import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';

type Sequence = 'intro' | 'passions' | 'principles' | 'closing' | 'achievements';
type Phase = 'waiting' | 'playing' | 'settled' | 'skipped';
const played = new Set<Sequence>();
const easeOut = [0.12, 0.82, 0.24, 1] as const;

export function useAboutViewport() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: .12, margin: '-60px 0px 0px 0px' });
  return { ref, inView };
}

export function useAboutEntrance(
  sequence: Sequence,
  viewport: ReturnType<typeof useAboutViewport>,
  reduced: boolean | null,
  ready: boolean,
  laterInView = false,
) {
  const { ref, inView } = viewport;
  const [eligible] = useState(() => !played.has(sequence) && typeof IntersectionObserver !== 'undefined');
  const [phase, setPhase] = useState<Phase>('waiting');
  const animate = eligible && !reduced && phase !== 'skipped';
  const finish = useCallback(() => setPhase('settled'), []);

  useEffect(() => {
    if (!animate || !ready || phase !== 'waiting') return;
    if (inView) {
      played.add(sequence);
      setPhase('playing');
    } else if (laterInView && ref.current && ref.current.getBoundingClientRect().bottom <= 60) {
      // A jump past this section should not hold up a section that's already visible.
      played.add(sequence);
      setPhase('skipped');
    }
  }, [animate, inView, laterInView, phase, ready, ref, sequence]);

  return {
    animate,
    started: phase === 'playing' || phase === 'settled',
    finished: !animate || phase === 'settled',
    finish,
  };
}

export const portraitEntrance: Variants = {
  waiting: { x: '22%', scale: .96, opacity: 0 },
  arrived: { x: 0, scale: 1, opacity: 1, transition: { duration: .38, ease: easeOut } },
};

export function createDirectionalEntrance(
  travel = (width: number) => width <= 650 ? Math.min(width * .23, 130) : width,
): Variants {
  return {
    waiting: (index: number) => ({
      x: (index % 2 === 0 ? -1 : 1) * travel(window.innerWidth),
      opacity: 0,
    }),
    arrived: (index: number) => ({
      x: 0, opacity: 1,
      transition: { duration: .55, delay: index * .5, ease: easeOut },
    }),
  };
}

const cardEntrance = createDirectionalEntrance();

export function AboutCardEntrance({ index, animate, started, onComplete, children }: {
  index: number;
  animate: boolean;
  started: boolean;
  onComplete?: () => void;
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
        animate={started ? 'arrived' : 'waiting'}
        onAnimationComplete={definition => {
          if (definition !== 'arrived') return;
          slot.current?.removeAttribute('data-entering');
          onComplete?.();
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function AboutTypewriter({ text, highlight = '', pending, started, onComplete }: {
  text: string;
  highlight?: string;
  pending: boolean;
  started: boolean;
  onComplete: () => void;
}) {
  const lead = useRef<HTMLSpanElement>(null);
  const ending = useRef<HTMLElement>(null);

  useEffect(() => {
    const output = lead.current;
    const accent = ending.current;
    if (!pending || !started || !output || !accent) return;
    const plain = Array.from(text);
    const colored = Array.from(highlight);
    const characters = [...plain, ...colored];
    let index = 0;
    let next = 0;
    let frame = 0;

    function type(now: number) {
      if (now >= next && output && accent) {
        index += 1;
        if (index <= plain.length) output.textContent = plain.slice(0, index).join('');
        else accent.textContent = colored.slice(0, index - plain.length).join('');
        if (index >= characters.length) {
          onComplete();
          return;
        }
        const last = characters[index - 1];
        next = now + (/[,.!?]/.test(last) ? 105 : 22 + Math.random() * 20);
      }
      frame = requestAnimationFrame(type);
    }

    frame = requestAnimationFrame(type);
    return () => cancelAnimationFrame(frame);
  }, [highlight, onComplete, pending, started, text]);

  return (
    <p className="about-typing" data-pending={pending || undefined}>
      <span className="about-typing-copy">{text}<strong>{highlight}</strong></span>
      {pending && started && (
        <span className="about-typing-visual" aria-hidden="true">
          <span className="about-typing-line"><span ref={lead} /><strong ref={ending} /></span>
        </span>
      )}
    </p>
  );
}
