export interface Project {
  title: string;
  description: string;
  logo: string;
  link: string;
  slug: string;
}

export const projects: Project[] = [
  {
    title: 'Furniture Store 3D',
    description:
      'Furniture store with an interactive 3D product viewer: rotate, zoom, and color options based on stock.',
    logo: '/logos/driwwwle.svg',
    link: 'https://github.com/Michael2197/MICFUR.git',
    slug: 'Furniture Store 3D',
  },
   {
    title: 'ERP/HMS Systems',
    description:
      'Front end of a modular ERP with 15+ business modules, role-based access, and interactive dashboards and charts. React, TypeScript, MUI, Electron.',
    logo: '/logos/vercel.svg',
    link: 'https://github.com/Michael2197/HMS-System.git',
    slug: 'ERP System',
  },
  {
    title: 'FS Restrunt Website',
    description:
      'Full-stack restaurant site with menu, table booking, and contact pages. React.js, PHP.',
    logo: '/logos/vsc.svg', 
    link: 'https://github.com/Michael2197/Restrunt',
    slug: 'FS Restrunt ',
  },
  {
    title: 'FS Gym Platform',
    description:
      'Full-stack gym website with registration, login, class booking, and an admin panel. PHP, MySQL.',
    logo: '/logos/coolify.svg',
    link: 'https://github.com/Michael2197/Gym-website-Full-stack-Native-',
    slug: 'FS GYM',
  },
];
