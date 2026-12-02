import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { navigation, type OpenPanel } from '../../config/portfolio';
import './Navbar.css';

export function Navbar({ openPanel, projectsActive, skillsActive, achievementsActive, hobbiesActive }: { openPanel: OpenPanel; projectsActive: boolean; skillsActive: boolean; achievementsActive: boolean; hobbiesActive: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  function dismiss() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) dismiss();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      dismiss();
      if (menuOpen) toggleRef.current?.focus();
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return createPortal(
    <header ref={headerRef} className="portfolio-navbar" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) dismiss();
    }}>
      <a href="#intro" className="monogram" aria-label="Madhav Soni home" onClick={dismiss}>M</a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen} aria-controls="navigation" ref={toggleRef}
        onClick={() => setMenuOpen(!menuOpen)}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d={menuOpen ? 'm5 5 14 14M19 5 5 19' : 'M3 7h18M3 12h18M3 17h18'} />
        </svg>
      </button>
      <div className={'nav-panel' + (menuOpen ? ' is-open' : '')}>
        <nav id="navigation" className="nav-links" aria-label="Main">
          {navigation.map(panel => (
            <button className="nav-item" type="button" key={panel}
              aria-current={(panel === 'Projects' && projectsActive) || (panel === 'Technical Skills' && skillsActive) || (panel === 'Achievements' && achievementsActive) || (panel === 'Hobbies' && hobbiesActive) ? 'location' : undefined}
              aria-haspopup={panel !== 'About Me' && panel !== 'Projects' && panel !== 'Technical Skills' && panel !== 'Achievements' && panel !== 'Hobbies' ? 'dialog' : undefined}
              onClick={event => {
                dismiss();
                openPanel(panel, menuOpen && toggleRef.current ? toggleRef.current : event.currentTarget);
              }}>
              {panel}
            </button>
          ))}
        </nav>
      </div>
    </header>,
    document.body,
  );
}
