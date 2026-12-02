const ridges = [
  'M0 178 80 150 116 154 182 120 247 134 310 107 350 116 470 79 518 98 611 65 689 92 749 81 830 100 924 73 975 91 1070 85 1160 115 1260 101 1360 129 1520 112 1680 162V240H0Z',
  'M0 215 83 174 146 183 272 136 333 145 410 121 529 155 635 130 740 160 834 151 950 144 1086 111 1145 135 1235 130 1369 164 1451 150 1576 171 1680 144V240H0Z',
  'M0 232 245 168 297 175 400 137 489 179 632 197 752 182 845 160 984 201 1115 166 1209 149 1355 185 1493 172 1680 220V240H0Z',
];
export function HobbyScenery() {
  return <>
    <svg className="hobby-connections" viewBox="0 0 1400 500" preserveAspectRatio="none" aria-hidden="true">
      {[55, 185, 315, 445].map((y, i) => {
        const end = [105, 205, 295, 395][i];
        const x = [465, 410, 410, 465][i];
        return <path key={y} d={`M${x} ${y} Q${x+62} ${y} 590 ${end} M${1400-x} ${y} Q${1338-x} ${y} 810 ${end}`} />;
      })}
    </svg>
    <svg className="hobby-landscape" viewBox="0 0 1680 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="hobby-horizon">
          <stop stopColor="#64ffd4" stopOpacity=".95" />
          <stop offset=".28" stopColor="#00bd89" stopOpacity=".64" />
          <stop offset="1" stopColor="#00a87c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="840" cy="104" rx="590" ry="104" fill="url(#hobby-horizon)" />
      {ridges.map((ridge, index) => <path d={ridge} key={index} fill={['#0a4736','#062e24','#041e18'][index]} />)}
      <path fill="#020e0b" d="M540 240 631 209 677 199 718 172 772 163 807 147 863 144 905 158 947 168 1000 195 1080 240Z" />
      <circle cx="842" cy="72" r="7" fill="#02120e" />
      <path fill="#02120e" d="m836 79 13 1 6 25-5 4-1 14 8 20-8 4-10-21-4 17-9 2 4-25 2-15-6-3 2-15Z" />
      <g className="hobby-waves">
        {Array.from({ length: 8 }, (_, i) => <path key={i} transform={`translate(0 ${i * 5})`}
          d="M-20 96Q75 67 156 118T389 207M1280 230Q1375 195 1460 197T1700 86" />)}
      </g>
    </svg>
  </>;
}
