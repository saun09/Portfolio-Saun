export const site = {
  name: 'Saundarya Subramaniam',
  shortName: 'Saundarya',
  tagline: 'I build AI and full-stack products. I’m also a violinist.',
  description:
    'Saundarya Subramaniam: final-year Computer Engineering student in Mumbai who builds AI and full-stack products. Projects, research, experience and contact.',
  education:
    'Final-year B.Tech in Computer Engineering at K J Somaiya School of Engineering, Mumbai. Expected June 2027, CGPA 9.57/10.',
  location: 'Mumbai, India',
  email: 'saundaryasubramaniam@gmail.com',
  github: 'https://github.com/saun09',
  linkedin: 'https://www.linkedin.com/in/saundarya-subramaniam',
  resumePdf: '/Saundarya-Subramaniam-Resume.pdf',
};

export const stats = [
  { value: '100+', label: 'pilot users' },
  { value: '2', label: 'research papers' },
  { value: '1st', label: 'prize, ElevenLabs hackathon (Mumbai)' },
];

export const nav = [
  { href: '/', label: 'Home', icon: 'house' },
  { href: '/experience', label: 'Experience', icon: 'briefcase' },
  { href: '/projects', label: 'Projects', icon: 'folder' },
  { href: '/research', label: 'Research', icon: 'book-open' },
  { href: '/beyond', label: 'Beyond code', icon: 'music' },
  { href: '/contact', label: 'Contact', icon: 'mail' },
] as const;
