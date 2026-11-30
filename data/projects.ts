export interface Project {
  title: string;
  description: string;
  logo: string;
  link: string;
  slug: string;
  image?:string;
}

export const projects: Project[] = [
   {
    title: 'Lucia AI',
    description:
      'AI assistant UI with chat, voice input and face emotion tracking. React, TypeScript, MUI.',
    logo: '/logos/driwwwle.svg',
    image:'/shots/lucia.png',
    link: 'https://github.com/Michael2197/LuciaAI.git',
    slug: 'Lucia AI',
  },
  {
    title: 'ERP System',
    description:
      'ERP/CRM dashboard with quotes, invoices, payments and reports. React, Redux, Ant Design.',
    logo: '/logos/vercel.svg',
    image:'/shots/erp.png',
    link: 'https://github.com/Michael2197/ERP-System.git',
    slug: 'ERP System',
  },
  {
    title: 'Furniture Store 3D',
    description:
      'Furniture store with an interactive 3D product viewer: rotate, zoom, and color options based on stock.',
    logo: '/logos/driwwwle.svg',
    image:'/shots/micfur.png',
    link: 'https://github.com/Michael2197/MICFUR.git',
    slug: 'Furniture Store 3D',
  },
   {
    title: 'HMS System',
    description:
      'Front end of a modular ERP with 15+ business modules, role-based access, and interactive dashboards and charts. React, TypeScript, MUI, Electron.',
    logo: '/logos/vercel.svg',
    image:'/shots/hms.png',
    link: 'https://github.com/Michael2197/HMS-System.git',
    slug: 'HMS System',
  },
  {
    title: 'Travel Tales',
    description:
      'Travel website with destinations and a trip booking form. Next.js, React.',
    logo: '/logos/vsc.svg', 
    image:'/shots/travel.png',
    link: 'https://github.com/Michael2197/travel-tales.git',
    slug: 'Travel tales ',
  },
  {
    title: 'FS Gym Platform',
    description:
      'Full-stack gym website with registration, login, class booking, and an admin panel. PHP, MySQL.',
    logo: '/logos/coolify.svg',
    image:'/shots/gym.png',
    link: 'https://github.com/Michael2197/Gym-website-Full-stack-Native-',
    slug: 'FS GYM',
  },
];
