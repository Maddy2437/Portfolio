import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import './TypedName.css';

const name = 'MADHAV SONI';
const keystrokeMs = [420, 220, 175, 235, 160, 205, 140, 290, 200, 155, 220];

export function TypedName() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [hasReplayed, setHasReplayed] = useState(false);
  const skipIntro = reduced && !hasReplayed;
  const isTyping = !skipIntro && count < name.length;

  useEffect(() => {
    if (!isTyping) return;
    let timer: number | undefined;

    function scheduleKeystroke() {
      window.clearTimeout(timer);
      if (!document.hidden) {
        timer = window.setTimeout(() => setCount(count + 1), keystrokeMs[count]);
      }
    }

    scheduleKeystroke();
    document.addEventListener('visibilitychange', scheduleKeystroke);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', scheduleKeystroke);
    };
  }, [count, isTyping]);

  const typed = name.slice(0, skipIntro ? name.length : count);
  const ghost = isTyping && !hasReplayed;

  return (
    <div className="name-block">
      <h1 id="hero-title" aria-label="Madhav Soni" className="typed-name">
        <span aria-hidden="true" className={ghost ? 'name-reserve name-reserve--ghost' : 'name-reserve'}>{name}</span>
        <span aria-hidden="true" className="name-ink">
          {typed.slice(0, 7)}<span>{typed.slice(7)}</span>
          {!skipIntro && <i className={isTyping ? 'name-caret' : 'name-caret is-finished'} />}
        </span>
      </h1>
      <button className="replay-typing" type="button" onClick={() => {
        setHasReplayed(true);
        setCount(0);
      }}>
        <span aria-hidden="true">↻</span> Replay typing
      </button>
    </div>
  );
}
