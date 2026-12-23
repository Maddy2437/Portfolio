import { workUrl } from '../../config/portfolio';
import { ProjectPreview } from './ProjectPreview';
import { projects, realWorldProjects, type Project } from './projects';
import { useProjectEntrance } from './useProjectEntrance';
import './Projects.css';

const marks = { blood: '♢', dsa: '‹/›', kernelx: '⟡', 'last-signal': '▣', local: '⌘', resonance: '◇', nutri5d: '◇' };

export function ProjectLinks({ project }: { project: Project }) {
  return <>
    {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <span className="project-arrow-glyph" aria-hidden="true">↗</span></a>}
    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo <span className="project-arrow-glyph" aria-hidden="true">↗</span></a>}
  </>;
}

export function ProjectStack({ project }: { project: Project }) {
  return <ul className="project-stack" aria-label="Technology and methods">
    {project.stack.map(technology => <li key={technology}>{technology}</li>)}
  </ul>;
}

export function Projects() {
  const featured = useProjectEntrance<HTMLDivElement>('featured');
  const resonance = useProjectEntrance<HTMLElement>('resonance');

  return <section id="projects" className="project-showcase" aria-labelledby="projects-title">
    <div className="project-showcase-inner">
      <header className="showcase-heading">
        <div>
          <p className="showcase-kicker">03 — PROJECTS</p>
          <h2 id="projects-title">Featured <em>Projects.</em></h2>
          <p>A collection of projects where I’ve applied my skills to solve real problems, build useful tools and explore new ideas.</p>
        </div>
        <a className="showcase-all" href={workUrl} target="_blank" rel="noreferrer">More on GitHub <span className="project-arrow-glyph" aria-hidden="true">↗</span></a>
      </header>
      <div className="showcase-grid" ref={featured}>
        <span className="showcase-orbit-trigger" aria-hidden="true" />
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      <section id="real-world-projects" className="real-world-projects" aria-labelledby="real-world-title" ref={resonance}>
        <h2 id="real-world-title">Real-World <em>Projects.</em></h2>
        {realWorldProjects.map(project => <ProjectCard key={project.id} project={project} />)}
      </section>
    </div>
  </section>;
}

function ProjectCard({ project }: { project: Project }) {
  const href = '#projects/' + project.id;
  return <article className={`showcase-card card--${project.visual}`}>
    <div className="showcase-copy">
      <span className="showcase-icon" aria-hidden="true">{project.visual === 'nutri5d'
        ? <img className="nutri5d-logo" src={import.meta.env.BASE_URL + 'images/project-showcases/' + project.screenshot} alt="" />
        : marks[project.visual]}</span>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ProjectStack project={project} />
      <div className="showcase-links">
        <a href={href} aria-label={`View project: ${project.title}`}>View Project <span aria-hidden="true">→</span></a>
        <ProjectLinks project={project} />
      </div>
    </div>
    <a href={href} className="showcase-art" aria-label={`Open ${project.title} preview`} tabIndex={-1}>
      <ProjectPreview project={project} />
      <span className="showcase-arrow" aria-hidden="true">↗</span>
    </a>
  </article>;
}
