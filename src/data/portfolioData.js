export const PROFILE = {
  name: 'Santiago Rubio Baena',
  shortName: 'Santiago Rubio',
  handle: 'Srubio-b',
  email: 'santiago.rubio.baena.22@gmail.com',
  github: 'https://github.com/Srubio-b',
  linkedin: 'https://www.linkedin.com/in/santiago-rubio-baena/',
  cvEs: '/cv/HV-Santiago-Rubio-ES-ATS.pdf',
  cvEn: '/cv/Resume-Santiago-Rubio-EN-ATS.pdf',
  city: 'Bello, Colombia',
};

export const CONTENT = {
  es: {
    nav: {
      work: 'Proyectos',
      experience: 'Recorrido',
      tools: 'Herramientas',
      contact: 'Contacto',
      cmdHint: 'Atajos',
    },
    hero: {
      headlineBefore: 'Construyo software web que resuelve problemas reales — y ',
      headlineItalic: 'automatizo',
      headlineAfter: ' lo que nadie debería hacer a mano.',
      intro:
        'Soy Santiago Rubio, desarrollador Full Stack desde Antioquia, Colombia. Me muevo cómodo entre React, Next.js, TypeScript, Node.js, PHP/Laravel y bases de datos SQL y NoSQL. Hoy combino desarrollo web con automatización en n8n y flujos de ingeniería asistidos por IA (Antigravity con Skills y servidores MCP).',
      nowLabel: 'Ahora mismo',
      nowText:
        'Desarrollando Travel App para L&A Viajes y Aventuras, terminando Análisis y Desarrollo de Software en el SENA y abierto a integrarme a un equipo Full Stack.',
      ctaWork: 'Ver proyectos',
      ctaCv: 'Descargar CV',
      copyEmail: 'Copiar correo',
      copiedEmail: 'Correo copiado',
    },
    github: {
      label: 'Actividad reciente en GitHub',
      loading: 'Consultando repositorios recientes...',
      fallback: 'Ver perfil completo en GitHub',
      updated: 'Actualizado',
    },
    work: {
      title: 'Proyectos',
      subtitle: 'Selecciona cualquier proyecto para ver el contexto, las decisiones técnicas y el repositorio.',
      contextLabel: 'Contexto',
      decisionsLabel: 'Decisiones técnicas',
      repoCta: 'Abrir repositorio en GitHub',
      items: [
        {
          id: 'travel-app',
          name: 'Travel App',
          client: 'L&A Viajes y Aventuras',
          year: '2026',
          role: 'Full Stack · Freelance',
          summary:
            'Plataforma web completa para una agencia de turismo con catálogo de destinos y paquetes, panel administrativo CRUD, autenticación e internacionalización ES/EN.',
          context:
            'La agencia necesitaba pasar de gestionar planes manualmente por chat a una plataforma propia rápida, fácil de administrar y lista para recibir consultas directas por WhatsApp.',
          decisions: [
            'Clean Architecture (domain, application, infrastructure) para desacoplar reglas de negocio de Next.js y Supabase.',
            'Next.js 16 App Router con Server Actions y API Routes en TypeScript estricto.',
            'Supabase sobre PostgreSQL para datos relacionales, autenticación y migraciones versionadas.',
            'Tailwind CSS v4, rutas internacionalizadas ([locale]) y verificación automatizada (lint + typecheck + format).',
          ],
          stack: ['Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS v4', 'i18n'],
          repo: 'https://github.com/Srubio-b/travel-app',
        },
        {
          id: 'turismla',
          name: 'Turismla',
          client: 'Web turística',
          year: '2025',
          role: 'Frontend · Performance',
          summary:
            'Sitio web turístico enfocado en tiempos de carga mínimos, SEO técnico y navegación limpia en dispositivos móviles.',
          context:
            'Un sitio informativo de viajes no necesita enviar megabytes de JavaScript al navegador; la prioridad era velocidad real en conexiones móviles.',
          decisions: [
            'Construido con Astro para generar HTML estático ligero con hidratación mínima.',
            'Estructura semántica optimizada para posicionamiento orgánico y lectura rápida.',
          ],
          stack: ['Astro', 'JavaScript', 'HTML5', 'CSS3'],
          repo: 'https://github.com/Srubio-b/Turismla',
        },
        {
          id: 'laravel',
          name: 'Sistema Web Laravel',
          client: 'Arquitectura Backend',
          year: '2026',
          role: 'Backend / Full Stack',
          summary:
            'Aplicación web en PHP y Laravel con arquitectura MVC, rutas RESTful, validaciones de servidor y persistencia relacional en SQL.',
          context:
            'Demostración práctica de dominio en el ecosistema PHP/Laravel, organización de controladores, modelos y consultas relacionales limpias.',
          decisions: [
            'Separación clara de responsabilidades bajo convenciones nativas de Laravel (MVC).',
            'Validación estructurada de peticiones y modelado relacional consistente.',
          ],
          stack: ['PHP', 'Laravel', 'SQL', 'REST API'],
          repo: 'https://github.com/Srubio-b/prueba_tecnica_laravel',
        },
        {
          id: 'angular',
          name: 'Gestión de Garantías',
          client: 'Aplicación SPA',
          year: '2026',
          role: 'Frontend · Angular',
          summary:
            'Interfaz web para gestión y seguimiento de garantías desarrollada con Angular y TypeScript.',
          context:
            'Proyecto enfocado en demostrar adaptabilidad rápida a frameworks empresariales fuera del ecosistema React.',
          decisions: [
            'Componentes modulares y tipado fuerte en TypeScript para flujos de formularios y estados.',
            'Arquitectura limpia orientada a mantenibilidad en equipos grandes.',
          ],
          stack: ['Angular', 'TypeScript', 'SPA', 'CSS3'],
          repo: 'https://github.com/Srubio-b/prueba-angular-garantias',
        },
        {
          id: 'form-nextjs',
          name: 'Next.js Interactive Forms',
          client: 'UI & Validación',
          year: '2023',
          role: 'Frontend · React',
          summary:
            'Prototipo enfocado en manejo de estado, validación y experiencia de usuario en formularios complejos con Next.js y TypeScript.',
          context:
            'Los formularios suelen ser la parte más frágil de cualquier producto web; este proyecto explora flujos claros y validación predecible.',
          decisions: [
            'Tipado estricto de entradas y retroalimentación inmediata para evitar errores silenciosos.',
          ],
          stack: ['Next.js', 'React', 'TypeScript'],
          repo: 'https://github.com/Srubio-b/form-nextJs',
        },
      ],
    },
    experience: {
      title: 'Recorrido',
      educationTitle: 'Formación',
      roles: [
        {
          period: 'Actualidad',
          company: 'L&A Viajes y Aventuras',
          role: 'Desarrollador Web Full Stack (Freelance)',
          description:
            'Construyo de principio a fin Travel App con Next.js, TypeScript, Tailwind CSS y Supabase (PostgreSQL), apoyándome en automatizaciones con n8n y flujos de ingeniería con IA (Antigravity con Skills y servidores MCP).',
        },
        {
          period: 'Jul 2023 — Ago 2024',
          company: 'Grupo Geard',
          role: 'Analista de Desarrollo',
          description:
            'Mantuve y evolucioné más de 4 sitios corporativos en producción (WordPress, PHP, JS). Mejoré tiempos de carga en picos de alto tráfico optimizando plugins y ajustando servidores en DigitalOcean, automaticé captación de leads y correos con workflows en HubSpot CRM y administré bases de datos MySQL.',
        },
        {
          period: 'Sep 2022 — Mar 2023',
          company: 'PROtalento',
          role: 'Desarrollador Full Stack (Práctica de Bootcamp)',
          description:
            'Seis meses de desarrollo práctico construyendo un e-commerce completo con Node.js, Express, EJS, Sass, MongoDB y Cloudinary.',
        },
      ],
      education: [
        { year: '2026', title: 'Análisis y Desarrollo de Software (Virtual)', place: 'SENA' },
        { year: '2024', title: 'Especialización Backend & Oracle DB', place: 'Oracle Next Education' },
        { year: '2023', title: 'Desarrollo Web Full Stack', place: 'Educación IT' },
        { year: '2023', title: 'Metodologías Ágiles (Scrum)', place: 'CESDE (Comfama)' },
      ],
    },
    tools: {
      title: 'Herramientas y criterio',
      note:
        'Más allá de un stack fijo, me interesa entender el problema, aprender rápido las herramientas del equipo y entregar código fácil de mantener.',
      rows: [
        {
          area: 'Frontend',
          items: 'React · Next.js · TypeScript · Astro · Tailwind CSS · JavaScript (ES6+) · Angular · HTML5 & CSS3 / Sass',
        },
        {
          area: 'Backend & APIs',
          items: 'Node.js · Express · PHP · Laravel · WordPress · APIs REST · Server Actions · EJS',
        },
        {
          area: 'Bases de datos',
          items: 'PostgreSQL / Supabase · MySQL · MongoDB · Oracle DB · Modelado relacional (SQL) y documental (NoSQL)',
        },
        {
          area: 'Automatización & IA',
          items: 'n8n · Antigravity (Skills & servidores MCP) · Agentes de codificación · HubSpot CRM · DigitalOcean · Git / GitHub',
        },
      ],
    },
    contact: {
      title: 'Hablemos',
      lead:
        'Si buscas un desarrollador Full Stack que aprenda rápido, cuide el detalle y sume a tu equipo desde el inicio, escríbeme.',
      cvLabel: 'Hojas de vida listas para ATS',
      cvEs: 'CV en Español (PDF)',
      cvEn: 'Resume in English (PDF)',
      form: {
        name: 'Nombre',
        email: 'Correo',
        subject: 'Asunto',
        message: 'Mensaje',
        namePh: 'Tu nombre',
        emailPh: 'nombre@empresa.com',
        subjectPh: 'Oportunidad laboral o proyecto',
        messagePh: 'Cuéntame brevemente qué están construyendo...',
        submit: 'Enviar mensaje',
        sending: 'Enviando...',
        success: 'Mensaje enviado. Gracias por escribir, te responderé pronto.',
        error: 'Hubo un problema al enviar. Puedes escribirme directo a santiago.rubio.baena.22@gmail.com.',
      },
    },
    palette: {
      placeholder: 'Escribe un comando o busca una sección...',
      empty: 'No hay coincidencias.',
      hint: 'ESC para cerrar',
      actions: [
        { id: 'projects', label: 'Ir a Proyectos', group: 'Navegación' },
        { id: 'experience', label: 'Ir a Recorrido y Formación', group: 'Navegación' },
        { id: 'tools', label: 'Ir a Herramientas', group: 'Navegación' },
        { id: 'contact', label: 'Ir a Contacto', group: 'Navegación' },
        { id: 'copy-email', label: 'Copiar correo electrónico', group: 'Acciones' },
        { id: 'cv-es', label: 'Descargar CV en Español (PDF)', group: 'Acciones' },
        { id: 'cv-en', label: 'Descargar Resume en Inglés (PDF)', group: 'Acciones' },
        { id: 'toggle-lang', label: 'Cambiar idioma a English (EN)', group: 'Preferencias' },
        { id: 'github', label: 'Abrir GitHub (@Srubio-b)', group: 'Enlaces' },
        { id: 'linkedin', label: 'Abrir LinkedIn', group: 'Enlaces' },
      ],
    },
  },
  en: {
    nav: {
      work: 'Work',
      experience: 'Background',
      tools: 'Tools',
      contact: 'Contact',
      cmdHint: 'Menu',
    },
    hero: {
      headlineBefore: 'I build web software that solves real problems — and ',
      headlineItalic: 'automate',
      headlineAfter: ' the work nobody should do by hand.',
      intro:
        "I'm Santiago Rubio, a Full Stack developer based in Antioquia, Colombia. I work comfortably across React, Next.js, TypeScript, Node.js, PHP/Laravel, and SQL & NoSQL databases — pairing web engineering with n8n automation and AI-assisted workflows (Antigravity with Skills and MCP servers).",
      nowLabel: 'Right now',
      nowText:
        'Building Travel App for L&A Viajes y Aventuras, completing Software Analysis & Development at SENA, and open to joining a Full Stack engineering team.',
      ctaWork: 'Explore work',
      ctaCv: 'Download Resume',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
    },
    github: {
      label: 'Recent GitHub activity',
      loading: 'Fetching recent repositories...',
      fallback: 'View full GitHub profile',
      updated: 'Updated',
    },
    work: {
      title: 'Selected work',
      subtitle: 'Pick any project to inspect its context, technical decisions, and source code.',
      contextLabel: 'Context',
      decisionsLabel: 'Technical decisions',
      repoCta: 'Open repository on GitHub',
      items: [
        {
          id: 'travel-app',
          name: 'Travel App',
          client: 'L&A Viajes y Aventuras',
          year: '2026',
          role: 'Full Stack · Freelance',
          summary:
            'Full-stack travel agency platform with a public destinations & packages catalog, admin CRUD dashboard, authentication, and ES/EN internationalization.',
          context:
            'The agency needed to move away from manually managing travel plans over chat into a fast, maintainable platform with direct WhatsApp lead handoff.',
          decisions: [
            'Clean Architecture (domain, application, infrastructure) keeping business rules decoupled from Next.js and Supabase.',
            'Next.js 16 App Router with Server Actions and API Routes in strict TypeScript.',
            'Supabase on PostgreSQL for relational data, auth, and versioned SQL migrations.',
            'Tailwind CSS v4, localized routes ([locale]), and automated verification scripts (lint + typecheck + format).',
          ],
          stack: ['Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS v4', 'i18n'],
          repo: 'https://github.com/Srubio-b/travel-app',
        },
        {
          id: 'turismla',
          name: 'Turismla',
          client: 'Tourism web platform',
          year: '2025',
          role: 'Frontend · Performance',
          summary:
            'Fast-loading tourism website focused on minimal client JavaScript, technical SEO, and clean mobile navigation.',
          context:
            'Content-heavy travel pages should load instantly on mobile networks without shipping bloated JavaScript bundles.',
          decisions: [
            'Built with Astro to output lightweight static HTML with minimal hydration.',
            'Semantic markup tuned for search indexing and fast scanning.',
          ],
          stack: ['Astro', 'JavaScript', 'HTML5', 'CSS3'],
          repo: 'https://github.com/Srubio-b/Turismla',
        },
        {
          id: 'laravel',
          name: 'Laravel Web System',
          client: 'Backend Architecture',
          year: '2026',
          role: 'Backend / Full Stack',
          summary:
            'PHP & Laravel web application following MVC structure, RESTful endpoints, server validation, and relational SQL persistence.',
          context:
            'Hands-on demonstration of clean controller organization, models, and relational data handling in the Laravel ecosystem.',
          decisions: [
            'Clear separation of concerns using idiomatic Laravel MVC patterns.',
            'Structured request validation and consistent relational schema design.',
          ],
          stack: ['PHP', 'Laravel', 'SQL', 'REST API'],
          repo: 'https://github.com/Srubio-b/prueba_tecnica_laravel',
        },
        {
          id: 'angular',
          name: 'Warranty Management',
          client: 'Enterprise SPA',
          year: '2026',
          role: 'Frontend · Angular',
          summary:
            'Single-page application for managing product warranties built with Angular and TypeScript.',
          context:
            'Built to showcase rapid onboarding and clean architecture inside enterprise frontend ecosystems beyond React.',
          decisions: [
            'Modular component design with strict TypeScript types for form flows and state.',
            'Maintainable folder structure tailored for larger engineering teams.',
          ],
          stack: ['Angular', 'TypeScript', 'SPA', 'CSS3'],
          repo: 'https://github.com/Srubio-b/prueba-angular-garantias',
        },
        {
          id: 'form-nextjs',
          name: 'Next.js Interactive Forms',
          client: 'UI & Validation',
          year: '2023',
          role: 'Frontend · React',
          summary:
            'Interactive form state and validation prototype built with Next.js, React, and TypeScript.',
          context:
            'Forms are often the most brittle surface of a web product; this project explores clear feedback and predictable validation.',
          decisions: [
            'Typed form inputs with immediate validation states to prevent silent user errors.',
          ],
          stack: ['Next.js', 'React', 'TypeScript'],
          repo: 'https://github.com/Srubio-b/form-nextJs',
        },
      ],
    },
    experience: {
      title: 'Background',
      educationTitle: 'Education',
      roles: [
        {
          period: 'Present',
          company: 'L&A Viajes y Aventuras',
          role: 'Freelance Full Stack Developer',
          description:
            'Designing and shipping Travel App end-to-end with Next.js, TypeScript, Tailwind CSS, and Supabase (PostgreSQL), supported by n8n automations and AI-assisted workflows (Antigravity with Skills and MCP servers).',
        },
        {
          period: 'Jul 2023 — Aug 2024',
          company: 'Grupo Geard',
          role: 'Development Analyst',
          description:
            'Maintained and evolved 4+ production corporate sites (WordPress, PHP, JS). Improved load times during traffic peaks by optimizing plugins and tuning DigitalOcean servers, automated lead capture and emails via HubSpot CRM workflows, and managed MySQL databases.',
        },
        {
          period: 'Sep 2022 — Mar 2023',
          company: 'PROtalento',
          role: 'Full Stack Developer (Bootcamp Capstone)',
          description:
            'Six-month hands-on build of an end-to-end e-commerce application using Node.js, Express, EJS, Sass, MongoDB, and Cloudinary.',
        },
      ],
      education: [
        { year: '2026', title: 'Software Analysis & Development (Online)', place: 'SENA' },
        { year: '2024', title: 'Backend & Oracle DB Specialization', place: 'Oracle Next Education' },
        { year: '2023', title: 'Full Stack Web Development', place: 'Educación IT' },
        { year: '2023', title: 'Agile Methodologies (Scrum)', place: 'CESDE (Comfama)' },
      ],
    },
    tools: {
      title: 'Tools & approach',
      note:
        'More than any single framework, I care about understanding the problem, ramping up quickly on a team stack, and shipping maintainable code.',
      rows: [
        {
          area: 'Frontend',
          items: 'React · Next.js · TypeScript · Astro · Tailwind CSS · JavaScript (ES6+) · Angular · HTML5 & CSS3 / Sass',
        },
        {
          area: 'Backend & APIs',
          items: 'Node.js · Express · PHP · Laravel · WordPress · REST APIs · Server Actions · EJS',
        },
        {
          area: 'Databases',
          items: 'PostgreSQL / Supabase · MySQL · MongoDB · Oracle DB · Relational (SQL) & Document (NoSQL) modeling',
        },
        {
          area: 'Automation & AI',
          items: 'n8n · Antigravity (Skills & MCP servers) · AI Coding Agents · HubSpot CRM · DigitalOcean · Git / GitHub',
        },
      ],
    },
    contact: {
      title: 'Get in touch',
      lead:
        "If you're looking for a Full Stack developer who learns fast, cares about craft, and adds value quickly to your team, let's talk.",
      cvLabel: 'ATS-ready resumes',
      cvEs: 'CV en Español (PDF)',
      cvEn: 'Resume in English (PDF)',
      form: {
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        namePh: 'Your name',
        emailPh: 'name@company.com',
        subjectPh: 'Full Stack role or project',
        messagePh: 'Tell me briefly what you are building...',
        submit: 'Send message',
        sending: 'Sending...',
        success: 'Message sent. Thanks for reaching out — I will reply shortly.',
        error: 'Could not send right now. You can email me directly at santiago.rubio.baena.22@gmail.com.',
      },
    },
    palette: {
      placeholder: 'Type a command or jump to a section...',
      empty: 'No matching commands.',
      hint: 'ESC to close',
      actions: [
        { id: 'projects', label: 'Jump to Projects', group: 'Navigate' },
        { id: 'experience', label: 'Jump to Background & Education', group: 'Navigate' },
        { id: 'tools', label: 'Jump to Tools', group: 'Navigate' },
        { id: 'contact', label: 'Jump to Contact', group: 'Navigate' },
        { id: 'copy-email', label: 'Copy email address', group: 'Actions' },
        { id: 'cv-es', label: 'Download Spanish CV (PDF)', group: 'Actions' },
        { id: 'cv-en', label: 'Download English Resume (PDF)', group: 'Actions' },
        { id: 'toggle-lang', label: 'Switch language to Español (ES)', group: 'Preferences' },
        { id: 'github', label: 'Open GitHub (@Srubio-b)', group: 'Links' },
        { id: 'linkedin', label: 'Open LinkedIn', group: 'Links' },
      ],
    },
  },
};
