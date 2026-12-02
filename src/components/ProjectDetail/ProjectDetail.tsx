import { ProjectLinks, ProjectStack } from '../Projects/Projects';
import { ProjectPreview } from '../Projects/ProjectPreview';
import type { Project } from '../Projects/projects';
import './ProjectDetail.css';

export function ProjectDetail({ project }: { project: Project }) {
  const artwork = project.showcase && import.meta.env.BASE_URL + 'images/project-showcases/' + project.showcase;
  return <main className={`project-detail detail--${project.visual}${artwork ? ' detail--showcase' : ''}`}>
    <div className="project-detail-inner">
      <a className="detail-back" href={project.visual === 'resonance' ? '#real-world-projects' : '#projects'}>← Back to projects</a>
      <header className="detail-heading">
        <p className="showcase-kicker">{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <ProjectStack project={project} />
        <div className="showcase-links"><ProjectLinks project={project} /></div>
      </header>
      {artwork ? (
        <figure className="detail-figure detail-artwork">
          <a href={artwork} target="_blank" rel="noopener noreferrer"
            aria-label={`Open full-size ${project.title} showcase artwork in a new tab`}>
            <img src={artwork} width="1536" height="1024" alt={`${project.title} showcase artwork`} fetchPriority="high" />
          </a>
          <figcaption>Project showcase artwork · Select the image to open it full size</figcaption>
        </figure>
      ) : (
        <figure className="detail-figure">
          <ProjectPreview project={project} />
          <figcaption>Illustrative project preview</figcaption>
        </figure>
      )}
      <div className="detail-study">
        {project.caseStudy.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}
      </div>
    </div>
  </main>;
}
