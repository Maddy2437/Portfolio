import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function HobbyScenery({ visible, delay }: { visible: boolean; delay: number }) {
  const svg = useRef<SVGSVGElement>(null);
  const [geometry, setGeometry] = useState({ width: 1, height: 1, paths: [] as string[] });

  useEffect(() => {
    const layout = svg.current?.parentElement;
    const portrait = layout?.querySelector<HTMLImageElement>('.hobby-portrait');
    if (!layout || !portrait) return;

    const columns = Array.from(layout.querySelectorAll('.hobby-column'), column =>
      Array.from(column.querySelectorAll('.hobby-card')),
    );
    function update() {
      if (!layout || !portrait) return;

      const bounds = layout.getBoundingClientRect();
      const width = bounds.width;
      const height = bounds.height;
      if (!width || !height) return;

      const center = width / 2;
      const paths = columns.flatMap((cards, side) => cards.map((card, index) => {
        const edge = card.getBoundingClientRect();
        const x = (side === 0 ? edge.right : edge.left) - bounds.left;
        const y = (edge.top + edge.height / 2) - bounds.top;
        const targetY = portrait.offsetTop + portrait.offsetHeight * (.21 + .42 * index / Math.max(1, cards.length - 1));
        const bend = x + (center - x) * .6;
        return `M ${x} ${y} C ${bend} ${y}, ${bend} ${targetY}, ${center} ${targetY}`;
      }));

      setGeometry({ width, height, paths });
    }

    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    [layout, portrait, ...columns.flat()].forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.svg ref={svg} className="hobby-connections" aria-hidden="true"
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      initial={delay ? { opacity: 0 } : false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: delay ? .34 : 0, delay }}>
      {geometry.paths.map((path, index) => <path key={index} d={path} vectorEffect="non-scaling-stroke" />)}
    </motion.svg>
  );
}
