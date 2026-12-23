import { ProjectLinks, ProjectStack } from '../Projects/Projects';
import { ProjectPreview } from '../Projects/ProjectPreview';
import { projects, realWorldProjects, type Project } from '../Projects/projects';
import { ThemeToggle } from '../Navbar/ThemeToggle';
import { caseStudies, type CaseFigure, type CaseSection, type CaseTable } from './caseStudies';
import './ProjectDetail.css';

const allProjects = [...projects, ...realWorldProjects];
const backHref = (project: Project) => realWorldProjects.some(item => item.id === project.id) ? '#real-world-projects' : '#projects';
const assetUrl = (name: string) => import.meta.env.BASE_URL + 'images/project-showcases/' + name;

function Figure({ figure, hero = false }: { figure: CaseFigure; hero?: boolean }) {
  return <figure className={hero ? 'case-hero-figure' : 'case-figure'}>
    <a href={assetUrl(figure.src)} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge: ${figure.alt} (opens in a new tab)`}>
      <img src={assetUrl(figure.src)} alt={figure.alt} width={figure.width} height={figure.height} loading={hero ? 'eager' : 'lazy'} decoding="async" />
    </a>
    <figcaption>{figure.caption}</figcaption>
  </figure>;
}

function Sections({ items }: { items: CaseSection[] }) {
  return <div className="case-grid">
    {items.map(item => <article className="case-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
  </div>;
}

function Results({ table }: { table: CaseTable }) {
  return <section className="case-section">
    <h2>{table.title}</h2>
    <table className="case-results">
      <thead><tr>{table.columns.map(col => <th scope="col" key={col}>{col}</th>)}</tr></thead>
      <tbody>{table.rows.map((row, index) => <tr key={row[0] + index}>
        {row.map((cell, col) => col === 0
          ? <th scope="row" key={col} data-label={table.columns[col]}>{cell}</th>
          : <td key={col} data-label={table.columns[col]}>{cell}</td>)}
      </tr>)}</tbody>
    </table>
    {table.note && <p className="case-note">{table.note}</p>}
  </section>;
}

export function ProjectDetail({ project }: { project: Project }) {
  const study = caseStudies[project.id];

  // Preserve the existing minimal route for legacy bookmarks with no full case study.
  if (!study) return <main className={`project-detail detail--${project.visual}`}>
    <div className="project-detail-inner">
      <a className="detail-back" href={backHref(project)}>← Back to projects</a>
      <header className="detail-heading">
        <p className="showcase-kicker">{project.category}</p>
        <h1>{project.title}</h1><p>{project.description}</p>
        <ProjectStack project={project} />
        <div className="showcase-links"><ProjectLinks project={project} /></div>
      </header>
      <figure className="detail-figure"><ProjectPreview project={project} /><figcaption>Illustrative project preview</figcaption></figure>
      <div className="detail-study">{project.caseStudy.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}</div>
    </div>
  </main>;

  const index = allProjects.findIndex(item => item.id === project.id);
  const previous = allProjects[(index - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(index + 1) % allProjects.length];
  return <main className={`project-detail case-study detail--${project.visual}`} aria-labelledby="case-title">
    <div className="project-detail-inner">
      <div className="case-toolbar">
        <a className="detail-back" href={backHref(project)}>← Back to projects</a>
        <ThemeToggle />
      </div>
      <header className="detail-heading case-heading">
        <p className="showcase-kicker">{project.category}</p>
        <h1 id="case-title">{project.title}</h1>
        <p>{study.subtitle}</p>
        <ProjectStack project={project} />
        <div className="case-links" aria-label="Project resources">
          {study.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span className="project-arrow-glyph" aria-hidden="true">↗</span></a>)}
        </div>
      </header>

      {study.gallery[0] && <Figure figure={study.gallery[0]} hero />}
      <section className="case-section">
        <h2>Overview</h2>
        <p>{study.overview}</p>
        <Sections items={[{ title: 'Problem statement', text: study.problem }, { title: 'Solution', text: study.solution }]} />
      </section>
      <section className="case-section">
        <h2>Features and functionality</h2>
        <Sections items={study.features} />
      </section>
      {study.tables?.map(table => <Results key={table.title} table={table} />)}
      <section className="case-section">
        <h2>Technology stack</h2>
        <Sections items={study.technologies} />
      </section>
      <section className="case-section">
        <h2>System architecture</h2>
        <ol className="case-pipeline" aria-label="Architecture flow in sequence">
          {study.architecture.map((step, i) => <li key={step.title}>
            <span className="case-step" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{step.title}</h3><p>{step.text}</p></div>
          </li>)}
        </ol>
        {study.architectureNote && <p className="case-note">{study.architectureNote}</p>}
      </section>
      <section className="case-section">
        <h2>Engineering challenges and decisions</h2>
        <Sections items={study.challenges} />
      </section>
      {study.gallery.length > 1 && <section className="case-section">
        <h2>Project gallery</h2>
        <div className="case-gallery">{study.gallery.slice(1).map(figure => <Figure key={figure.src} figure={figure} />)}</div>
      </section>}
      <section className="case-section">
        <h2>Conclusion</h2>
        <p>{study.conclusion}</p>
        <div className="case-links">{study.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span className="project-arrow-glyph" aria-hidden="true">↗</span></a>)}</div>
      </section>
      <nav className="case-navigation" aria-label="Project navigation">
        <a href={'#projects/' + previous.id}><span>← Previous project</span><strong>{previous.title}</strong></a>
        <a href={backHref(project)}>Back to projects</a>
        <a href={'#projects/' + next.id}><span>Next project →</span><strong>{next.title}</strong></a>
      </nav>
    </div>
  </main>;
}
