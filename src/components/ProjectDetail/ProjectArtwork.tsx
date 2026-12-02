import type { CSSProperties } from 'react';
import type { Project } from '../Projects/projects';

const imageWidth = 1536;
const imageHeight = 1024;

type Bounds = readonly [x: number, y: number, width: number, height: number];
type Hotspot = readonly [label: string, href: string | undefined, bounds: Bounds];
type Action = readonly [label: string, destination: 'demo' | 'github' | undefined, bounds: Bounds];

const navigation: Hotspot[] = [
  ['Madhav Soni home', '#intro', [84, 4, 185, 48]],
  ['Home', '#intro', [706, 4, 75, 49]],
  ['About', '#about', [817, 4, 69, 49]],
  ['Projects', '#projects', [918, 4, 103, 49]],
  ['Skills', '#technical-skills', [1054, 4, 70, 49]],
  ['Achievements', '#achievements', [1158, 4, 136, 49]],
  ['Contact', '#contact', [1342, 4, 87, 49]],
];

const actions: Partial<Record<Project['visual'], Action[]>> = {
  blood: [
    ['Live Demo', 'demo', [102, 293, 174, 48]],
    ['View Code', 'github', [295, 293, 169, 48]],
    ['Read Paper', undefined, [483, 293, 170, 48]],
  ],
  dsa: [
    ['Live Demo', 'demo', [103, 290, 177, 48]],
    ['View Code', 'github', [298, 290, 169, 48]],
    ['View Site', 'demo', [485, 290, 162, 48]],
  ],
  resonance: [
    ['Visit Website', 'demo', [102, 288, 183, 47]],
    ['View Code', 'github', [304, 288, 161, 47]],
    ['Company Site', 'demo', [483, 288, 178, 47]],
  ],
  runner: [
    ['Play Game', 'demo', [102, 311, 179, 47]],
    ['View Code', 'github', [298, 311, 168, 47]],
    ['Game Design', undefined, [483, 311, 179, 47]],
  ],
};

function position([x, y, width, height]: Bounds): CSSProperties {
  return {
    left: (x / imageWidth * 100) + '%',
    top: (y / imageHeight * 100) + '%',
    width: (width / imageWidth * 100) + '%',
    height: (height / imageHeight * 100) + '%',
  };
}

export function ProjectArtwork({ project, src }: { project: Project; src: string }) {
  const back = project.visual === 'resonance' ? '#real-world-projects' : '#projects';
  const hotspots: Hotspot[] = [
    ...navigation,
    ['Back to Projects', back, [94, 72, 159, 33]],
    ...(actions[project.visual] ?? []).map(([label, destination, bounds]): Hotspot => [
      label, destination && project[destination], bounds,
    ]),
  ];

  return (
    <main className="project-artwork" aria-label={project.title}>
      <img src={src} width={imageWidth} height={imageHeight} alt={`${project.title} project showcase`} fetchPriority="high" />
      {hotspots.map(([label, href, bounds]) => {
        const style = position(bounds);
        const external = href?.startsWith('https://');
        return href ? (
          <a key={label} className="artwork-hotspot" style={style} href={href} aria-label={label}
            target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} />
        ) : (
          <span key={label} className="artwork-hotspot artwork-hotspot--unavailable" style={style} role="link"
            aria-disabled="true" aria-label={label + ' unavailable'} title={label + ' — link unavailable'} />
        );
      })}
    </main>
  );
}
