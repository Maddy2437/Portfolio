import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SkillTrack } from './SkillTrack';
import { skillTracks } from './skillTracks';
import './TechnicalSkills.css';

export function TechnicalSkills() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  return <section id="technical-skills" className="technical-skills" aria-labelledby="technical-skills-title" data-static={paused || undefined}>
    <motion.header className="technical-skills-heading"
      initial={reduced ? false : { y: 10 }} whileInView={{ y: 0 }}
      viewport={{ once: true }} transition={{ duration: .35 }}>
      <p className="skills-kicker"><span>04 —</span> Technical Skills</p>
      <h2 id="technical-skills-title">Technologies I <em>work with.</em></h2>
      <p>Technologies, tools and concepts I’ve explored through projects, coursework and personal learning.</p>
    </motion.header>
    <div className="skill-tracks">
      {skillTracks.filter(track => track.skills.length > 0).map(track => <SkillTrack track={track} key={track.name} />)}
    </div>
    <div className="skill-controls">
      <button type="button" onClick={() => setPaused(value => !value)}>
        {paused ? 'Resume tracks' : 'Pause and show all skills'}
      </button>
    </div>
  </section>;
}
