import type { Lang } from '../i18n';

// Edita estos datos con tu información personal.
export const site = {
  name: 'Alex Pérez Argomedo',
  shortName: 'Alex Pérez',
  role: 'Consultor en Ciberseguridad',
  title: 'Ingeniero en Informática',
  tagline:
    'Protejo accesos privilegiados y sistemas críticos, y desarrollo automatizaciones, apps web y PWAs que hacen el trabajo más eficiente.',
  // Roles que rotan bajo el nombre en la portada
  roles: [
    'Consultor en Ciberseguridad',
    'Ingeniero en Informática',
    'Especialista en PAM / CyberArk',
    'Desarrollador web',
  ],
  email: 'alexmatiasp01@gmail.com',
  location: 'Santiago, Chile',
  company: 'Assertiva S.A.',
  // Foto para los datos estructurados: se sirve desde el sitio (public/avatar.jpg),
  // así no dependemos de un servicio externo. Es la misma imagen de src/assets/avatar.jpg.
  avatar: '/avatar.jpg',
  social: [
    { label: 'GitHub', href: 'https://github.com/AlexPerez7' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alexperezargomedo/' },
    { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/16018274/alex-p%c3%a9rez' },
  ],
  skills: [
    {
      group: 'Ciberseguridad',
      items: [
        'PAM / CyberArk',
        'EDR',
        'SIEM',
        'Gestión de vulnerabilidades',
        'Hardening',
        'ISO 27001',
        'Linux',
      ],
    },
    {
      group: 'Desarrollo',
      items: [
        'Python',
        'JavaScript',
        'TypeScript',
        'Java',
        'React',
        'Next.js',
        'Django',
        'Flask',
        'Tailwind CSS',
      ],
    },
    {
      group: 'Datos y automatización',
      items: ['PostgreSQL', 'Supabase', 'PowerShell', 'APIs REST', 'Power BI', 'SAP'],
    },
  ],
};

// Versión en inglés de los textos de arriba
const en: Partial<typeof site> = {
  role: 'Cybersecurity Consultant',
  title: 'Computer Engineer',
  tagline:
    'I protect privileged access and critical systems, and build automations, web apps and PWAs that make work more efficient.',
  roles: [
    'Cybersecurity Consultant',
    'Computer Engineer',
    'PAM / CyberArk Specialist',
    'Web Developer',
  ],
  skills: [
    {
      group: 'Cybersecurity',
      items: [
        'PAM / CyberArk',
        'EDR',
        'SIEM',
        'Vulnerability management',
        'Hardening',
        'ISO 27001',
        'Linux',
      ],
    },
    { group: 'Development', items: site.skills[1].items },
    {
      group: 'Data and automation',
      items: ['PostgreSQL', 'Supabase', 'PowerShell', 'REST APIs', 'Power BI', 'SAP'],
    },
  ],
};

export const getSite = (lang: Lang): typeof site => (lang === 'en' ? { ...site, ...en } : site);
