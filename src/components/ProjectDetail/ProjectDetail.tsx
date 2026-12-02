import { workUrl } from '../../config/portfolio';
import { panelContent } from '../PortfolioDialog/panelContent';
import './ProjectDetail.css';

const focus = [
  'My focus was taking ownership of the complete implementation, from defining the problem to building the system.',
  'The research question is how to distinguish a rare genetic signal from noise when a variant appears in only a small fraction of cells.',
  'The platform focuses on revisiting algorithms and data structures during practice and revision.',
  'These experiments explore the practical constraints of running language models locally, including memory use and response latency.',
];
export function ProjectDetail({ index, back }: { index: number; back: string }) {
  const project = panelContent.Projects[index];
  return <main className="project-detail"><a href={back}>← Projects</a>
    <h1>{project.heading}</h1><p>{project.detail}</p><p>{focus[index]}</p>
    <a href={workUrl} target="_blank" rel="noreferrer">GitHub repositories ↗</a>
  </main>;
}
