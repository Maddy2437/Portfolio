import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { About, slug } from './components/About/About';
import { ProjectDetail } from './components/ProjectDetail/ProjectDetail';
import { PortfolioDialog } from './components/PortfolioDialog/PortfolioDialog';
import { Projects } from './components/Projects/Projects';
import { findProject } from './components/Projects/projects';
import { navigation, type OpenPanel, type PortfolioPanel } from './config/portfolio';
import { Navbar } from './components/Navbar/Navbar';
import { Achievements } from './components/Achievements/Achievements';
import { TechnicalSkills } from './components/TechnicalSkills/TechnicalSkills';
import { Hobbies } from './components/Hobbies/Hobbies';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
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
  const projectsRoute = base === 'projects' || section === 'projects';
  const skillsRoute = base === 'technical-skills' || section === 'technical-skills';
  const leadershipRoute = base === 'leadership' || section === 'leadership';
  const achievementsRoute = base === 'achievements' || section === 'achievements';
  const hobbiesRoute = base === 'hobbies';
  const contactRoute = base === 'contact' || section === 'contact';
  const panel = navigation.filter(label => label !== 'Projects' && label !== 'Technical Skills' && label !== 'Achievements' && label !== 'Leadership' && label !== 'Hobbies' && label !== 'Contact').find(label => slug(label) === section);
  const project = projectsRoute ? findProject(base === 'projects' ? section : item) : undefined;
  const page = project ? 'project/' + project.id : 'portfolio';
  const activePanel: PortfolioPanel = contactRoute ? 'Contact'
    : projectsRoute || base === 'real-world-projects' ? 'Projects'
    : skillsRoute ? 'Technical Skills'
    : leadershipRoute ? 'Leadership'
    : achievementsRoute ? 'Achievements'
    : hobbiesRoute ? 'Hobbies'
    : 'About Me';

  function positionPage() {
    if (about && section === 'beyond') document.getElementById('about-top')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else if (project) window.scrollTo({ top: 0, behavior: 'instant' });
    else if (base === 'real-world-projects' || projectsRoute) document.getElementById(base === 'real-world-projects' ? base : 'projects')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else if (skillsRoute) document.getElementById('technical-skills')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else if (leadershipRoute) {
      const leadership = document.querySelector('#achievements .achievement-subheading');
      if (leadership) window.scrollTo({
        top: leadership.getBoundingClientRect().top + window.scrollY - (document.querySelector('.portfolio-navbar')?.clientHeight ?? 0) - 20,
        behavior: reduced ? 'instant' : 'smooth',
      });
    }
    else if (achievementsRoute) document.getElementById('achievements')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else if (contactRoute) {
      void document.fonts.ready.then(() => {
        if (location.hash.slice(1) !== hash) return;
        document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
      });
    }
    else if (hobbiesRoute) document.getElementById('hobbies')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else if (base === 'footer') document.getElementById('footer')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else if (!section) document.getElementById(about ? 'about-top' : 'intro')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
  }
  useEffect(positionPage, [hash, reduced]);
  const openPanel: OpenPanel = (next, opener) => {
    trigger.current = opener;
    const target = next === 'About Me' ? 'about' : next === 'Projects' ? 'projects' : next === 'Contact' || next === 'Technical Skills' || next === 'Achievements' || next === 'Leadership' || next === 'Hobbies' ? slug(next) : origin + '/' + slug(next);
    if (location.hash === '#' + target && (target === 'about' || target === 'projects' || target === 'technical-skills' || target === 'achievements' || target === 'leadership' || target === 'hobbies' || target === 'contact')) positionPage();
    location.hash = target;
  };
  function navigateFromFooter(target: string) {
    if (location.hash === '#' + target) {
      positionPage();
    } else {
      window.history.pushState(null, '', '#' + target);
      setHash(target);
    }
  }
  function closePanel() {
    location.hash = origin;
    trigger.current?.focus();
  }
  return <div className="portfolio">
    {!project && <Navbar openPanel={openPanel} activePanel={activePanel} />}
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={page} initial={{ opacity: reduced ? 1 : .55, x: reduced ? 0 : about ? 8 : -8, scale: reduced ? 1 : .998 }}
        animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: reduced ? 1 : .65, x: reduced ? 0 : -5 }}
        transition={{ duration: reduced ? 0 : .18 }} onAnimationComplete={positionPage}>
        {project ? <ProjectDetail project={project} /> : <>
          <a className="skip-link" href="#intro">Skip to introduction</a>
          <main><Hero openPanel={openPanel} /><div className="about-projects-flow"><About /><Projects /><TechnicalSkills /></div><Achievements /><Hobbies /><Contact /></main>
          <Footer onNavigate={navigateFromFooter} />
        </>}
      </motion.div>
    </AnimatePresence>
    {panel && !project && <PortfolioDialog key={hash} panel={panel} onClose={closePanel} />}
  </div>;
}
