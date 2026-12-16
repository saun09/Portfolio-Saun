export const site = {
  name: 'Saundarya Subramaniam',
  shortName: 'Saundarya',
  tagline: 'I build AI products that reach real users, and play the violin when I’m not.',
  // Back of the profile card (flip it on the Home page). Written in your voice: edit freely.
  note: [
    'I’ve played the violin since 2010 and spent six years teaching music to children with disabilities.',
    'Today I build AI for health, farming and supply chains.',
  ],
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
  { href: '/writing', label: 'Writing', icon: 'pen-line' },
  { href: '/beyond', label: 'Beyond code', icon: 'music' },
  { href: '/contact', label: 'Contact', icon: 'mail' },
] as const;
