import type { Lang } from '../i18n';

// Perfil, experiencia, formación y certificaciones. De aquí salen la página «Sobre mí» y el PDF
// del CV: después de editar, regenera el PDF con `npm run cv`.

interface Education {
  title: string;
  school: string;
  period: string;
  note?: string;
  /** Enlace opcional de la nota (p. ej. al proyecto de título, si tiene página) */
  noteHref?: string;
}

const es = {
  summary:
    'Ingeniero en Informática y Consultor en Ciberseguridad con más de dos años de experiencia, especializado en Privileged Access Management (PAM) e Identity Security. Experiencia en implementación, integración, administración y soporte de soluciones CyberArk (Idira) en entornos empresariales. Complemento mi especialización con el desarrollo de software, herramientas internas y automatizaciones orientadas a mejorar procesos operativos y de seguridad.',
  experience: [
    {
      role: 'Consultor en Seguridad Informática',
      company: 'Assertiva S.A.',
      period: 'Sep 2024 – actualidad',
      location: 'Santiago, Chile',
      highlights: [
        'Implementación, integración, configuración y administración de soluciones de gestión de accesos privilegiados (PAM) en entornos SaaS y on-premises.',
        'Soporte especializado a organizaciones de distintos sectores, con foco en la protección de credenciales privilegiadas, políticas de acceso y continuidad operativa.',
        'Actualización, mantenimiento y recuperación de componentes de plataformas CyberArk, incluida la gestión de cuentas y sesiones privilegiadas.',
        'Integración de soluciones PAM con servicios de identidad, plataformas SIEM e infraestructura corporativa.',
        'Diagnóstico y resolución de incidencias mediante análisis de logs y eventos, validación de componentes y coordinación técnica con fabricantes.',
        'Desarrollo de herramientas internas y automatizaciones con Python, PowerShell y APIs REST para optimizar tareas de administración, auditoría, reportes y mantenimiento.',
        'Implementación y administración de Kaspersky Next EDR en endpoints corporativos: políticas, exclusiones, controles de aplicaciones y gestión de vulnerabilidades.',
        'Elaboración de documentación técnica y procedimientos operativos; participación en reuniones de seguimiento y resolución de incidencias con clientes.',
      ],
    },
    {
      role: 'Analista de Datos y Gestión de Información Junior',
      company: 'CCU',
      period: 'Oct 2023 – Ene 2024',
      location: 'Chile',
      highlights: [
        'Análisis de datos SAP y desarrollo de dashboards en Power BI y Looker Studio para facilitar la gestión y redistribución de inventarios entre plantas productivas.',
        'Automatización de la generación y consolidación de reportes con Google Apps Script y Microsoft Excel.',
      ],
    },
    {
      role: 'Ayudante de Electricista y Soporte TI',
      company: 'Municipalidad de Pumanque',
      period: 'Dic 2019 – Feb 2020',
      location: "Pumanque, O'Higgins",
      highlights: [
        'Instalación, mantenimiento y reparación de sistemas eléctricos municipales.',
        'Configuración y mantenimiento de hardware y software municipal.',
      ],
    },
  ],
  education: [
    {
      title: 'Ingeniería en Informática',
      school: 'Duoc UC',
      period: '2020 – 2024',
      note: 'Proyecto de título: Pandas-AI',
    },
    {
      title: 'Técnico de Nivel Medio en Electrónica',
      school: 'Liceo Bicentenario Instituto Politécnico Santa Cruz',
      period: '2018 – 2019',
    },
  ] as Education[],
  certifications: [
    'Privileged Access Management (PAM) Install and Configure for Partners',
    'Google Cybersecurity Professional Certificate',
    'XM Cyber CUE – Certified User Expert',
    'Scrum Foundations Professional Certificate (SFPC)',
    'Fundamentos del desarrollo web: Full Stack o Front-end',
    'BeyondTrust (estudio y capacitación)',
    'NetWitness SIEM (laboratorio y capacitación)',
  ],
  languages: [{ name: 'Inglés', level: 'Intermedio, con uso profesional' }],
};

const en: typeof es = {
  summary:
    'Computer Engineer and Cybersecurity Consultant with more than two years of experience, specialized in Privileged Access Management (PAM) and Identity Security. Experienced in implementing, integrating, administering and supporting CyberArk (Idira) solutions in enterprise environments. I complement that specialization with software development, internal tools and automations that improve operational and security processes.',
  experience: [
    {
      role: 'Information Security Consultant',
      company: 'Assertiva S.A.',
      period: 'Sep 2024 – present',
      location: 'Santiago, Chile',
      highlights: [
        'Implementation, integration, configuration and administration of privileged access management (PAM) solutions in SaaS and on-premises environments.',
        'Specialized support for organizations across different sectors, focused on protecting privileged credentials, access policies and business continuity.',
        'Upgrade, maintenance and recovery of CyberArk platform components, including privileged account and session management.',
        'Integration of PAM solutions with identity services, SIEM platforms and corporate infrastructure.',
        'Troubleshooting through log and event analysis, component validation and technical coordination with vendors.',
        'Development of internal tools and automations with Python, PowerShell and REST APIs to streamline administration, auditing, reporting and maintenance tasks.',
        'Deployment and administration of Kaspersky Next EDR on corporate endpoints: policies, exclusions, application controls and vulnerability management.',
        'Technical documentation and operating procedures; follow-up meetings and incident resolution with clients.',
      ],
    },
    {
      role: 'Junior Data and Information Management Analyst',
      company: 'CCU',
      period: 'Oct 2023 – Jan 2024',
      location: 'Chile',
      highlights: [
        'SAP data analysis and dashboards in Power BI and Looker Studio to support inventory management and redistribution between production plants.',
        'Automated report generation and consolidation with Google Apps Script and Microsoft Excel.',
      ],
    },
    {
      role: 'Electrician Assistant and IT Support',
      company: 'Municipality of Pumanque',
      period: 'Dec 2019 – Feb 2020',
      location: "Pumanque, O'Higgins",
      highlights: [
        'Installation, maintenance and repair of municipal electrical systems.',
        'Setup and maintenance of municipal hardware and software.',
      ],
    },
  ],
  education: [
    {
      title: 'Computer Engineering',
      school: 'Duoc UC',
      period: '2020 – 2024',
      note: 'Capstone project: Pandas-AI',
    },
    {
      title: 'Mid-level Electronics Technician',
      school: 'Liceo Bicentenario Instituto Politécnico Santa Cruz',
      period: '2018 – 2019',
    },
  ],
  certifications: [
    'Privileged Access Management (PAM) Install and Configure for Partners',
    'Google Cybersecurity Professional Certificate',
    'XM Cyber CUE – Certified User Expert',
    'Scrum Foundations Professional Certificate (SFPC)',
    'Web Development Fundamentals: Full Stack or Front-end',
    'BeyondTrust (study and training)',
    'NetWitness SIEM (lab and training)',
  ],
  languages: [{ name: 'English', level: 'Intermediate, used professionally' }],
};

export const getCv = (lang: Lang) => (lang === 'en' ? en : es);
