import type { Project } from './projects';
import './ProjectPreview.css';

export function ProjectPreview({ project }: { project: Project }) {
  return <div className={`project-preview preview--${project.visual}`} aria-hidden="true">
    {project.visual === 'blood' || project.visual === 'dsa' ? <div className="preview-dashboard">
      <header><span>{project.visual === 'blood' ? '◉' : '⌘'}</span> {project.title}</header>
      <div className="preview-dashboard-body">
        <aside><b>Dashboard</b><span>{project.visual === 'blood' ? 'Forecasting' : 'Problem sheet'}</span><span>{project.visual === 'blood' ? 'Inventory' : 'Revision'}</span></aside>
        <div className="preview-widget">
          <strong>{project.visual === 'blood' ? 'Blood Demand Forecast' : 'My Progress'}</strong>
          {project.visual === 'blood' ? <>
            <div className="preview-chart"><i /><i /></div>
            <div className="preview-metrics"><span>Demand</span><span>Supply</span><span>Inventory</span></div>
          </> : <div className="preview-progress"><b>72%</b><div><span>Solved</span><span>In revision</span><span>Remaining</span></div></div>}
        </div>
      </div>
    </div> : project.visual === 'research' ? <div className="preview-research">
      <span>LOW-FREQUENCY VARIANTS</span>
      <div className="preview-helix">
        {Array.from({ length: 20 }, (_, step) => {
          const offset = Math.cos(step * .55) * 45;
          return <div key={step} style={{ width: Math.abs(offset) + '%', opacity: .55 + Math.cos(step * .55) * .3 }} />;
        })}
      </div>
      <span>GENOMIC SIGNAL ANALYSIS</span>
    </div> : project.visual === 'runner' ? <div className="preview-runner">
      <strong>VOID<br />RUNNER</strong>
      <div className="preview-mountains" />
      <div className="preview-runner-track"><i /><b /><b /></div>
    </div> : project.visual === 'resonance' ? <div className="preview-resonance">
      <header>Resonance Digital</header>
      <strong>Building<br /><em>Digital Solutions</em></strong>
      <p>Products, tools and experiences.</p>
    </div> : <div className="preview-research"><strong>Local model experiments</strong></div>}
  </div>;
}
