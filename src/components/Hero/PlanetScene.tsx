import './PlanetScene.css';

export function PlanetScene() {
  return (
    <div className="planet-scene" aria-hidden="true">
      <img className="scene-art" src="/images/hero-neon-dotscape.webp"
        alt="" width="1672" height="941" fetchPriority="high" />
      <div className="scene-wave" />
      <div className="scene-stars">
        <i /><i /><i /><i /><i /><i /><i /><i />
      </div>
    </div>
  );
}
