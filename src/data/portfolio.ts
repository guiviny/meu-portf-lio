import type { Project, Skill, SocialLink } from '../types/portfolio';

export const skills: Skill[] = [
  { name: 'React', abbreviation: 'Re', category: 'Front-end' },
  { name: 'Next.js', abbreviation: 'Nx', category: 'Front-end' },
  { name: 'TypeScript', abbreviation: 'TS', category: 'Front-end' },
  { name: 'Tailwind CSS', abbreviation: 'Tw', category: 'Front-end' },
  { name: 'Node.js', abbreviation: 'No', category: 'Back-end' },
  { name: 'Express', abbreviation: 'Ex', category: 'Back-end' },
  { name: 'mongodb', abbreviation: 'DB', category: 'Back-end' },
  { name: 'Git & GitHub', abbreviation: 'Gt', category: 'Ferramentas' },
];

export const projects: Project[] = [
  {
    title: 'Gerador de QR Code e Senhas',
    description:
      'CLI em Node.js para gerar QR Codes no terminal e criar senhas personalizadas com configurações definidas por variáveis de ambiente.',
    image: '/img/project-qrcode-password.jpg',
    tags: ['Node.js', 'JavaScript', 'CLI', 'QR Code'],
    github: 'https://github.com/guiviny/Gerador-de-QRCODE-e-SENHA',
    demo: "",
    featured: false,
  },
  {
    title: 'Nexus Commerce',
    description: 'Experiência de e-commerce mobile-first com catálogo, carrinho persistente e checkout intuitivo.',
    image: '/img/project-mobile.png',
    tags: ['Next.js', 'Tailwind', 'API REST'],
    github: 'https://github.com/guiviny',
    demo: '#contato',
  },

];

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', value: '@guiviny', href: 'https://github.com/guiviny' },
  { label: 'LinkedIn', value: 'Guilherme Vinícius', href: 'https://www.linkedin.com/in/guilhermevfz/' },
  { label: 'E-mail', value: 'Vamos conversar', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=guigui.vinyy@gmail.com&su=Contato pelo portfólio&body=Olá Guilherme, vi seu portfólio e gostaria de conversar.' },
];