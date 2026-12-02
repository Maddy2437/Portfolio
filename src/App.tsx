import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { About, slug } from './components/About/About';
import { ProjectDetail } from './components/ProjectDetail/ProjectDetail';
import { PortfolioDialog } from './components/PortfolioDialog/PortfolioDialog';
import { panelContent } from './components/PortfolioDialog/panelContent';
import { navigation, type OpenPanel } from './config/portfolio';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';

export default function App() {
  const [hash, setHash] = useState(() => location.hash.slice(1));
  const trigger = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const update = () => setHash(location.hash.slice(1));
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  const [base, section, item] = hash.split('/');
  const about = base === 'about';
  const origin = about ? 'about' : 'home';
  const panel = navigation.find(label => slug(label) === section);
  const project = section === 'projects' ? panelContent.Projects.findIndex(entry => slug(entry.heading) === item) : -1;
  const page = project >= 0 ? 'project/' + item : 'portfolio';

  function positionPage() {
    if (section === 'beyond') document.getElementById('beyond')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else if (project >= 0) window.scrollTo({ top: 0, behavior: 'instant' });
    else if (!section) document.getElementById(about ? 'about-top' : 'intro')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
  }
  useEffect(positionPage, [hash, reduced]);
  const openPanel: OpenPanel = (next, opener) => {
    trigger.current = opener;
    if (next === 'About Me' && location.hash === '#about') {
      document.getElementById('about-top')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    }
    location.hash = next === 'About Me' ? 'about' : origin + '/' + slug(next);
  };
  function closePanel() {
    location.hash = origin;
    trigger.current?.focus();
  }
  return <div className="portfolio">
    {project < 0 && <Navbar openPanel={openPanel} />}
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={page} initial={{ opacity: reduced ? 1 : .55, x: reduced ? 0 : about ? 8 : -8, scale: reduced ? 1 : .998 }}
        animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: reduced ? 1 : .65, x: reduced ? 0 : -5 }}
        transition={{ duration: reduced ? 0 : .18 }} onAnimationComplete={positionPage}>
        {project >= 0 ? <ProjectDetail index={project} back={'#' + origin + '/projects'} /> : <>
          <a className="skip-link" href="#intro">Skip to introduction</a>
          <main><Hero openPanel={openPanel} /><About /></main>
        </>}
      </motion.div>
    </AnimatePresence>
    {panel && project < 0 && <PortfolioDialog key={hash} panel={panel} onClose={closePanel} projectBase={'#' + origin + '/projects/'} />}
  </div>;
}
