import { motion, useReducedMotion } from 'framer-motion';
import { workUrl } from '../../config/portfolio';
import { ProjectPreview } from './ProjectPreview';
import { projects, resonanceDigital, type Project } from './projects';
import './Projects.css';

const marks = { blood: '♢', dsa: '‹/›', research: '⟡', runner: '▣', local: '⌘', resonance: '◇' };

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
      <div className="showcase-grid">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
      <section id="real-world-projects" className="real-world-projects" aria-labelledby="real-world-title">
        <h2 id="real-world-title">Real-World <em>Projects.</em></h2>
        <ProjectCard project={resonanceDigital} index={0} />
        <a className="showcase-next" href="#technical-skills">Technical Skills <span aria-hidden="true">↓</span></a>
      </section>
    </div>
  </section>;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion();
  const href = '#projects/' + project.id;
  return <motion.article className={`showcase-card card--${project.visual}`} key={project.id}
    initial={reduced ? false : { y: 12 }}
    whileInView={{ y: 0 }} viewport={{ once: true, amount: .2 }}
    transition={{ duration: .32, delay: (index % 2) * .07 }}>
    <div className="showcase-copy">
      <span className="showcase-icon" aria-hidden="true">{marks[project.visual]}</span>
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
  </motion.article>;
}
