export type Lang = 'en' | 'es';

export const ui = {
  en: {
    nav: { work: 'Work', skills: 'Skills', about: 'About', contact: 'Contact' },
    hero: {
      eyebrow: 'Backend-oriented Full-Stack Developer',
      title: 'I build real-world software that holds up in production.',
      lead: 'From data model and APIs to frontend and deployment. I focus on systems with clear business logic, security, and measurable quality — not just demos.',
      ctaPrimary: 'See my work',
      ctaSecondary: 'Contact me',
      location: 'Paso de los Libres, Corrientes, Argentina',
      available: 'Open to employment & freelance',
    },
    proof: [
      { k: '1944', l: 'tests in Tempus (evidence in repo)', note: 'test suite / CI-backed quality' },
      { k: '5', l: 'end-to-end products built', note: 'from idea to working system' },
      { k: '21', l: 'architecture decisions (ADRs)', note: 'documented tradeoffs' },
      { k: '3', l: 'deployment stacks shipped', note: 'Render · Vercel · Supabase · Cloudflare' },
    ],
    work: {
      eyebrow: 'Selected work',
      title: 'Projects with real problems behind them.',
      lead: 'Case studies based on actual code, architecture and tests. No invented metrics.',
      viewCase: 'View case study',
      code: 'Source code',
      featured: 'Featured',
      other: 'Other projects',
      problem: 'Problem',
      solution: 'Solution',
      decisions: 'Key decisions',
      evidence: 'Evidence',
      stack: 'Stack',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'A stack built by shipping.',
      lead: 'Tools I actually used across these projects — grouped by what they solve.',
    },
    about: {
      eyebrow: 'About',
      title: 'Engineering mindset, hands-on roots.',
      p1: "I'm Alesio Vieira, a developer from Argentina focused on backend and full-stack product engineering. I started in backend, grew into frontend, and now build complete products end-to-end.",
      p2: "I hold a degree in Backend/Frontend Software Engineering and a Higher Technician degree in Software Development. I'm also a Technician in Electromechanical Equipment Repair & Installation — a background that helps me think across software and hardware when systems meet the real world.",
      p3: "I care about clear domain modeling, secure defaults, tests that mean something, and interfaces that respect the user.",
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's build something solid.",
      lead: "I'm available for employment and freelance projects. The fastest way to reach me is by email.",
      email: 'Email me',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      copy: 'Copy email',
      copied: 'Copied!',
    },
    footer: { made: 'Designed & built by Alesio Vieira.', stack: 'Built with Astro & Tailwind.' }
  },
  es: {
    nav: { work: 'Proyectos', skills: 'Stack', about: 'Sobre mí', contact: 'Contacto' },
    hero: {
      eyebrow: 'Desarrollador Full-Stack con foco en Backend',
      title: 'Construyo software real que aguanta en producción.',
      lead: 'Del modelo de datos y las APIs al frontend y el despliegue. Me enfoco en sistemas con lógica de negocio clara, seguridad y calidad medible — no solo demos.',
      ctaPrimary: 'Ver proyectos',
      ctaSecondary: 'Contactarme',
      location: 'Paso de los Libres, Corrientes, Argentina',
      available: 'Disponible para empleo y freelance',
    },
    proof: [
      { k: '1944', l: 'tests en Tempus (evidencia en repo)', note: 'suite de tests / calidad con CI' },
      { k: '5', l: 'productos construidos end-to-end', note: 'de la idea al sistema funcionando' },
      { k: '21', l: 'decisiones de arquitectura (ADRs)', note: 'tradeoffs documentados' },
      { k: '3', l: 'stacks de despliegue', note: 'Render · Vercel · Supabase · Cloudflare' },
    ],
    work: {
      eyebrow: 'Trabajo seleccionado',
      title: 'Proyectos con problemas reales detrás.',
      lead: 'Casos de estudio basados en código, arquitectura y tests reales. Sin métricas inventadas.',
      viewCase: 'Ver caso de estudio',
      code: 'Código fuente',
      featured: 'Destacado',
      other: 'Otros proyectos',
      problem: 'Problema',
      solution: 'Solución',
      decisions: 'Decisiones clave',
      evidence: 'Evidencia',
      stack: 'Stack',
    },
    skills: {
      eyebrow: 'Habilidades',
      title: 'Un stack construido haciendo.',
      lead: 'Herramientas que usé de verdad en estos proyectos — agrupadas por lo que resuelven.',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Mentalidad de ingeniería, base práctica.',
      p1: 'Soy Alesio Vieira, desarrollador de Argentina enfocado en backend e ingeniería de producto full-stack. Empecé en backend, crecí hacia frontend y hoy construyo productos completos de punta a punta.',
      p2: 'Soy Ingeniero en Desarrollo Backend-Frontend y Técnico Superior en Desarrollo de Software. También soy Técnico en Reparación e Instalación de Equipos Electromecánicos — una base que me ayuda a pensar en software y hardware cuando los sistemas se encuentran con el mundo real.',
      p3: 'Me importan el modelado de dominio claro, los defaults seguros, los tests que significan algo y las interfaces que respetan al usuario.',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Construyamos algo sólido.',
      lead: 'Estoy disponible para empleo y proyectos freelance. La forma más rápida de contactarme es por email.',
      email: 'Enviarme un email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      copy: 'Copiar email',
      copied: '¡Copiado!',
    },
    footer: { made: 'Diseñado y construido por Alesio Vieira.', stack: 'Hecho con Astro & Tailwind.' }
  }
} as const;

export type UI = typeof ui.en;
