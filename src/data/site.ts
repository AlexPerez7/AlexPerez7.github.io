import type { Lang } from '../i18n';

// Aptitudes. Las listas que no cambian con el idioma se comparten.
const pam = [
  'PAM / CyberArk',
  'Privilege Cloud',
  'PAM Self-Hosted',
  'Digital Vault',
  'PVWA',
  'CPM',
  'PSM / PSMP',
  'Identity',
  'EPM',
  'SIA',
  'Active Directory',
  'Microsoft Entra ID',
  'GPO',
];
const development = [
  'Python',
  'PowerShell',
  'JavaScript',
  'TypeScript',
  'Bash',
  'SQL',
  'Java',
  'FastAPI',
  'Flask',
  'Django',
  'React',
  'Next.js',
  'Tailwind CSS',
];
const infrastructure = [
  'Windows Server',
  'Linux',
  'VMware vSphere / ESXi',
  'Azure',
  'Docker',
  'PostgreSQL',
  'Supabase',
];
const ai = ['Claude Code', 'Codex', 'Antigravity', 'OpenCode'];

// Edita estos datos con tu información personal.
// En cada grupo de aptitudes, `top` es lo que se ve en la portada (vacío: el grupo no aparece)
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
  ],
  skills: [
    {
      group: 'PAM e identidad',
      top: [
        'PAM / CyberArk',
        'Privilege Cloud',
        'PAM Self-Hosted',
        'Active Directory',
        'Microsoft Entra ID',
      ],
      items: pam,
    },
    {
      group: 'Seguridad',
      top: ['Kaspersky Next EDR', 'SIEM', 'Gestión de vulnerabilidades', 'Hardening', 'ISO 27001'],
      items: [
        'Kaspersky Next EDR',
        'SIEM',
        'Gestión de vulnerabilidades',
        'Hardening',
        'Análisis de logs',
        'ISO 27001',
      ],
    },
    {
      group: 'Desarrollo y automatización',
      top: ['Python', 'PowerShell', 'TypeScript', 'React', 'FastAPI'],
      items: [...development, 'APIs REST'],
    },
    {
      group: 'Infraestructura y datos',
      top: ['Windows Server', 'Linux', 'Azure', 'Docker', 'PostgreSQL'],
      items: [...infrastructure, 'Power BI', 'SAP'],
    },
    { group: 'Herramientas de IA', top: [], items: ai },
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
      group: 'PAM and identity',
      top: [
        'PAM / CyberArk',
        'Privilege Cloud',
        'PAM Self-Hosted',
        'Active Directory',
        'Microsoft Entra ID',
      ],
      items: pam,
    },
    {
      group: 'Security',
      top: ['Kaspersky Next EDR', 'SIEM', 'Vulnerability management', 'Hardening', 'ISO 27001'],
      items: [
        'Kaspersky Next EDR',
        'SIEM',
        'Vulnerability management',
        'Hardening',
        'Log analysis',
        'ISO 27001',
      ],
    },
    {
      group: 'Development and automation',
      top: ['Python', 'PowerShell', 'TypeScript', 'React', 'FastAPI'],
      items: [...development, 'REST APIs'],
    },
    {
      group: 'Infrastructure and data',
      top: ['Windows Server', 'Linux', 'Azure', 'Docker', 'PostgreSQL'],
      items: [...infrastructure, 'Power BI', 'SAP'],
    },
    {
      group: 'AI tools',
      /** Lo que se ve en la portada */
      top: [],
      items: ai,
    },
  ],
};

export const getSite = (lang: Lang): typeof site => (lang === 'en' ? { ...site, ...en } : site);
