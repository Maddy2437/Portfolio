const paths = {
  trophy: 'M7 3h10v6a5 5 0 0 1-10 0V3ZM7 5H3v2a5 5 0 0 0 4 5m10-7h4v2a5 5 0 0 1-4 5m-5 2v5m-4 2h8m-7 0v-2h6v2',
  cap: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v8',
  target: 'M20 10a8 8 0 1 1-6-6m2 8a4 4 0 1 1-4-4m0 4 7-7m-2 0h2V3',
  medal: 'm8 10-4-7h5l3 6m4 1 4-7h-5l-3 6m0 0a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-3 9-2 4 5-2 5 2-2-4',
  coins: 'M3 12c0-3 10-3 10 0s-10 3-10 0Zm0 0v6c0 3 10 3 10 0v-6m-10 3c0 3 10 3 10 0m-3-7V5c0-3 11-3 11 0s-11 3-11 0m11 0v9c0 2-4 3-6 3m0-4c3 0 6-1 6-2m-9-2c4 1 9 0 9-1',
  people: 'M9 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm-4 12v-2a7 7 0 0 1 14 0v2H5ZM6 6a3 3 0 0 0 0 6m12-6a3 3 0 0 1 0 6M4 14a5 5 0 0 0-3 5h2m17-5a5 5 0 0 1 3 5h-2',
};

export function AchievementIcon({ name }: { name: keyof typeof paths }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

const faces = [
  { transform: 'matrix(1 .38 1 -.38 4 43)', color: '#ffdc29' },
  { transform: 'matrix(1 .38 0 1 4 43)', color: '#ef3924' },
  { transform: 'matrix(1 -.38 0 1 82 72.64)', color: '#176ce0' },
];
export function SolvedCube() {
  return <svg viewBox="0 0 164 154" className="achievement-cube" aria-hidden="true">
    {faces.map(({ transform, color }) => <g key={color} transform={transform}>
      <rect width="78" height="78" rx="4" fill="#0b1110" />
      {Array.from({ length: 9 }, (_, tile) => <rect key={tile}
        x={tile % 3 * 26 + 2} y={Math.floor(tile / 3) * 26 + 2}
        width="22" height="22" rx="2" fill={color} stroke="#ffffff40" />)}
    </g>)}
  </svg>;
}
