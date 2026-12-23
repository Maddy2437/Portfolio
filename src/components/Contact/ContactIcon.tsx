import { GitHubIcon, LinkedInIcon } from '../UI/SocialLinks';

const paths = {
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.8 3.4a2 2 0 0 1-.6 2.1L8 10.5a16 16 0 0 0 5.5 5.5l1.3-1.3a2 2 0 0 1 2.1-.6l3.4.8a2 2 0 0 1 1.7 2Z',
  email: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 1 9 7 9-7',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 21v-2a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2Z',
  message: 'M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-3.9-.8L3 22l1.4-5A9 9 0 1 1 21 11.5ZM8 11.5h.01m3.99 0h.01m3.99 0h.01',
  external: 'M13 3h8v8m0-8-10 10m8 0v7H4V5h7',
  download: 'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5',
  send: 'm22 2-7 20-4-9-9-4 20-7ZM11 13 22 2',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
};

export type ContactIconName = keyof typeof paths | 'github' | 'linkedin' | 'leetcode' | 'codeforces';

export function ContactIcon({ name }: { name: ContactIconName }) {
  if (name === 'github') return <GitHubIcon />;
  if (name === 'linkedin') return <LinkedInIcon />;
  if (name === 'codeforces') return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect x="2" y="17" width="8" height="16" rx="2.5" fill="#ffbf28" />
      <rect x="14" y="7" width="8" height="26" rx="2.5" fill="#00aafa" />
      <rect x="26" y="19" width="8" height="14" rx="2.5" fill="#fc3228" />
    </svg>
  );
  if (name === 'leetcode') return (
    <svg viewBox="0 0 32 32" fill="none" strokeWidth="3.3" strokeLinecap="round" aria-hidden="true">
      <path d="m17 4-9 9a6 6 0 0 0 0 9l4 4a6 6 0 0 0 8 0l4-4" stroke="#fafafa" />
      <path d="m17 4 8 8M15 17h13m-8 9 4-4" stroke="#ffa51e" />
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
