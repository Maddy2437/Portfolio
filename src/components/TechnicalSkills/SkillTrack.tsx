import type { CSSProperties } from 'react';
import type { SkillTrackData } from './skillTracks';

export function SkillTrack({ track }: { track: SkillTrackData }) {
  return <div className="skill-track" data-direction={track.direction}
    style={{ '--track-duration': track.duration + 's' } as CSSProperties}>
    <div className="skill-track-window">
      <div className="skill-track-belt">
        {[false, true].map(copy => (
          <ul key={String(copy)} className="skill-track-list" aria-label={copy ? undefined : track.name}
            aria-hidden={copy || undefined} data-copy={copy || undefined} role="list">
            {track.skills.map(skill => <li className="skill-item" key={skill.name}>
              {skill.logo && <img className={'skill-logo skill-logo--' + skill.logo}
                src={import.meta.env.BASE_URL + 'skills/' + skill.logo + '.svg'}
                width="44" height="44" alt="" decoding="async" />}
              <span>{skill.name}</span>
            </li>)}
          </ul>
        ))}
      </div>
    </div>
    <span className="skill-track-arrow" aria-hidden="true">{track.direction === 'right' ? '→' : '←'}</span>
  </div>;
}
