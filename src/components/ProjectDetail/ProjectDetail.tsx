import { ProjectLinks, ProjectStack } from '../Projects/Projects';
import { ProjectPreview } from '../Projects/ProjectPreview';
import type { Project } from '../Projects/projects';
import { ProjectArtwork } from './ProjectArtwork';
import './ProjectDetail.css';

export function ProjectDetail({ project }: { project: Project }) {
  const artwork = project.showcase && import.meta.env.BASE_URL + 'images/project-showcases/' + project.showcase;
  if (artwork) return <ProjectArtwork project={project} src={artwork} />;

  return <main className={`project-detail detail--${project.visual}`}>
    <div className="project-detail-inner">
      <a className="detail-back" href={project.visual === 'resonance' || project.visual === 'nutri5d' ? '#real-world-projects' : '#projects'}>← Back to projects</a>
      <header className="detail-heading">
        <p className="showcase-kicker">{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <ProjectStack project={project} />
        <div className="showcase-links"><ProjectLinks project={project} /></div>
      </header>
      <figure className="detail-figure">
        <ProjectPreview project={project} />
        <figcaption>{project.screenshot ? `Actual ${project.title} project screenshot` : 'Illustrative project preview'}</figcaption>
      </figure>
      <div className="detail-study">
        {project.caseStudy.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}
      </div>
    </div>
  </main>;
}
