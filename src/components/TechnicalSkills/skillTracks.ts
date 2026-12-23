export interface Skill {
  name: string;
  logo?: string;
}

export interface SkillTrackData {
  name: string;
  direction: 'left' | 'right';
  duration: number;
  skills: Skill[];
}

// Starting inventory. Add, remove or reorder entries here as the portfolio evolves.
export const skillTracks: SkillTrackData[] = [
  {
    name: 'Programming languages and computer science', direction: 'left', duration: 55,
    skills: [
      { name: 'C', logo: 'c' }, { name: 'C++', logo: 'cplusplus' },
      { name: 'Python', logo: 'python' }, { name: 'Java', logo: 'java' },
      { name: 'JavaScript', logo: 'javascript' }, { name: 'TypeScript', logo: 'typescript' },
      { name: 'SQL' }, { name: 'Data Structures and Algorithms' },
      { name: 'Object-Oriented Programming' }, { name: 'Computer Networks' },
      { name: 'Computer Architecture' }, { name: 'Operating Systems' }, { name: 'Database Management Systems' },
    ],
  },
  {
    name: 'Web development and storage', direction: 'right', duration: 61,
    skills: [
      { name: 'React', logo: 'react' }, { name: 'Vite', logo: 'vitejs' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' }, { name: 'Node.js', logo: 'nodejs' },
      { name: 'Express.js', logo: 'express' }, { name: 'Prisma ORM' },
      { name: 'REST APIs' },
      { name: 'MySQL', logo: 'mysql' }, { name: 'PostgreSQL', logo: 'postgresql' },
      { name: 'LocalStorage' }, { name: 'React Router' }, { name: 'EmailJS' }, { name: 'Cloudinary' },
    ],
  },
  {
    name: 'Developer tools and frontend foundations', direction: 'left', duration: 52,
    skills: [
      { name: 'Docker', logo: 'docker' }, { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' }, { name: 'Linux', logo: 'linux' },
      { name: 'VS Code', logo: 'vscode' }, { name: 'Postman', logo: 'postman' },
      { name: 'Vercel' }, { name: 'CMake' }, { name: 'GoogleTest' }, { name: 'Playwright' }, { name: 'Vitest' },
      { name: 'HTML', logo: 'html5' }, { name: 'CSS', logo: 'css3' }, { name: 'Framer Motion' },
    ],
  },
  {
    name: 'AI, data and systems', direction: 'right', duration: 70,
    skills: [
      { name: 'Scikit-learn', logo: 'scikitlearn' }, { name: 'Pandas', logo: 'pandas' },
      { name: 'NumPy', logo: 'numpy' }, { name: 'Matplotlib', logo: 'matplotlib' },
      { name: 'LLMs' },
      { name: 'Data Analysis' }, { name: 'Time-Series Forecasting' },
      { name: 'Machine Learning' }, { name: 'XGBoost' },
      { name: 'WebAssembly' }, { name: 'Emscripten' }, { name: 'Phaser 3' }, { name: 'Zustand' },
    ],
  },
];
