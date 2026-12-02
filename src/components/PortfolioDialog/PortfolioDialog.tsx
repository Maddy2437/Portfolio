import { useLayoutEffect, useRef, useState } from 'react';
import { contactUrl, links, type PortfolioPanel } from '../../config/portfolio';
import { panelContent } from './panelContent';
import './PortfolioDialog.css';

interface PortfolioDialogProps {
  panel: Exclude<PortfolioPanel, 'Projects' | 'Technical Skills' | 'Achievements' | 'Leadership' | 'Hobbies'>;
  onClose: () => void;
}

export function PortfolioDialog({ panel, onClose }: PortfolioDialogProps) {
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
                <h3>{entry.heading}</h3>
                <p>{entry.detail}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
