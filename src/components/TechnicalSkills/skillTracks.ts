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
    name: 'Programming languages', direction: 'right', duration: 46,
    skills: [
      { name: 'C', logo: 'c' }, { name: 'C++', logo: 'cplusplus' },
      { name: 'Python', logo: 'python' }, { name: 'Java', logo: 'java' },
      { name: 'JavaScript', logo: 'javascript' }, { name: 'TypeScript', logo: 'typescript' },
      { name: 'SQL' },
    ],
  },
  {
    name: 'Web development and storage', direction: 'left', duration: 67,
    skills: [
      { name: 'React', logo: 'react' }, { name: 'Vite', logo: 'vitejs' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' }, { name: 'Node.js', logo: 'nodejs' },
      { name: 'Express.js', logo: 'express' }, { name: 'MongoDB', logo: 'mongodb' },
      { name: 'HTML', logo: 'html5' }, { name: 'CSS', logo: 'css3' },
      { name: 'Framer Motion' }, { name: 'REST APIs' },
      { name: 'MySQL', logo: 'mysql' }, { name: 'PostgreSQL', logo: 'postgresql' },
      { name: 'SQLite', logo: 'sqlite' }, { name: 'LocalStorage' },
    ],
  },
  {
    name: 'Developer tools', direction: 'right', duration: 51,
    skills: [
      { name: 'Docker', logo: 'docker' }, { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' }, { name: 'Linux', logo: 'linux' },
      { name: 'VS Code', logo: 'vscode' }, { name: 'Postman', logo: 'postman' },
      { name: 'WSL' }, { name: 'Figma', logo: 'figma' },
    ],
  },
  {
    name: 'AI, data and computer science', direction: 'left', duration: 81,
    skills: [
      { name: 'Scikit-learn', logo: 'scikitlearn' }, { name: 'Pandas', logo: 'pandas' },
      { name: 'NumPy', logo: 'numpy' }, { name: 'Matplotlib', logo: 'matplotlib' },
      { name: 'LLMs' }, { name: 'Data Structures and Algorithms' },
      { name: 'Data Analysis' }, { name: 'Time-Series Forecasting' },
      { name: 'Machine Learning' }, { name: 'Generative AI' },
      { name: 'Object-Oriented Programming' }, { name: 'Operating Systems' },
      { name: 'Database Management Systems' }, { name: 'Computer Networks' },
      { name: 'Computer Architecture' },
    ],
  },
];
