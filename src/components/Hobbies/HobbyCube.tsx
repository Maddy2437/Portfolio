const faces = ['left', 'right', 'top'] as const;

export function HobbyCube() {
  return <div className="hobby-orbit" aria-hidden="true">
    <div className="hobby-cube-float">
      <div className="hobby-cube">
        {faces.map(face => <div className={`hobby-cube-face hobby-cube-face--${face}`} key={face}>
          {Array.from({ length: 9 }, (_, index) => <span key={index} />)}
        </div>)}
      </div>
    </div>
  </div>;
}
