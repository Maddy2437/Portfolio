import { useLayoutEffect, useRef, useState } from 'react';
import { contactUrl, links, workUrl, type PortfolioPanel } from '../../config/portfolio';
import { panelContent } from './panelContent';
import { slug } from '../About/About';
import './PortfolioDialog.css';

interface PortfolioDialogProps {
  panel: PortfolioPanel;
  projectBase: string;
  onClose: () => void;
}

export function PortfolioDialog({ panel, onClose, projectBase }: PortfolioDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copyStatus, setCopyStatus] = useState('');

  useLayoutEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Copy unavailable. You can select the email address above.');
    }
  }

  return (
    <dialog ref={dialog} className="portfolio-dialog" aria-labelledby="panel-title" onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="panel-body">
        <div className="panel-header">
          <h2 id="panel-title">{panel}</h2>
          <button type="button" className="panel-close" aria-label="Close panel"
            onClick={() => dialog.current?.close()}>×</button>
        </div>
        {panel === 'Contact' && !links.email ? (
          <a className="panel-email" href={links.github}>Visit my GitHub profile ↗</a>
        ) : panel === 'Contact' ? (
          <>
            <a className="panel-email" href={contactUrl}>{links.email}</a>
            <div className="panel-actions">
              <a href={contactUrl}>Send email</a>
              <button type="button" onClick={copyEmail}>Copy email</button>
            </div>
            <p role="status">{copyStatus}</p>
          </>
        ) : (
          <ul className="panel-entries">
            {panelContent[panel].map(entry => (
              <li key={entry.heading}>
                <h3>{panel === 'Projects' ? <a href={projectBase + slug(entry.heading)}>{entry.heading} ↗</a> : entry.heading}</h3>
                <p>{entry.detail}</p>
              </li>
            ))}
          </ul>
        )}
        {panel === 'Projects' && (
          <div className="panel-actions">
            <a href={workUrl} target="_blank" rel="noopener noreferrer">Browse GitHub repositories ↗</a>
          </div>
        )}
      </div>
    </dialog>
  );
}
