import { useEffect, useRef } from 'react';
import { renderFooterWaves } from './footerWaves';

export function FooterWaves() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) return renderFooterWaves(canvas.current);
  }, []);

  return <canvas ref={canvas} className="footer-wave-canvas" aria-hidden="true" />;
}
