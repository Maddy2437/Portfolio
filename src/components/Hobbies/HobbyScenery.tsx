export function HobbyScenery() {
  return (
    <svg className="hobby-connections" viewBox="0 0 1400 500" preserveAspectRatio="none" aria-hidden="true">
      {[55, 185, 315, 445].map((y, i) => {
        const end = [105, 205, 295, 395][i];
        const x = [465, 410, 410, 465][i];
        return <path key={y} d={`M${x} ${y} Q${x+62} ${y} 590 ${end} M${1400-x} ${y} Q${1338-x} ${y} 810 ${end}`} />;
      })}
    </svg>
  );
}
