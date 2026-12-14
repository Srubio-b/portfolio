export const PROFILE = {
  name: 'Santiago Rubio Baena',
  shortName: 'Santiago Rubio',
  email: 'santiago.rubio.baena.22@gmail.com',
  phone: '+57 300 646 9825',
  github: 'https://github.com/Srubio-b',
  linkedin: 'https://www.linkedin.com/in/santiago-rubio-baena/',
  cvEs: '/cv/HV-Santiago-Rubio-ES-ATS.pdf',
  cvEn: '/cv/Resume-Santiago-Rubio-EN-ATS.pdf',
  location: 'Bello, Antioquia, Colombia',
};

export const CONTENT = {
  es: {
    nav: {
      projects: 'Proyectos',
      experience: 'Experiencia',
      skills: 'Stack',
      contact: 'Contacto',
      downloadCv: 'Descargar CV',
    },
    hero: {
      badge: 'Disponible para roles Full Stack · Remoto / Traslado',
      title: 'Desarrollo aplicaciones web modernas, escalables y automatizadas con IA.',
      subtitle:
        'Soy Santiago Rubio, Desarrollador Web Full Stack. Trabajo con React, Next.js, TypeScript, Node.js, PHP/Laravel y bases de datos SQL & NoSQL, integrando automatización con n8n y flujos de ingeniería con IA (Antigravity con Skills y servidores MCP).',
      ctaPrimary: 'Explorar proyectos',
      ctaSecondary: 'Descargar CV (PDF)',
      panelTitle: 'Enfoque de ingeniería',
      panelItems: [
        { label: 'Frontend moderno', value: 'React · Next.js · TypeScript · Astro · Tailwind' },
        { label: 'Backend & Datos', value: 'Node.js · Laravel · SQL & NoSQL (MySQL, PostgreSQL, MongoDB)' },
        { label: 'Automatización & IA', value: 'n8n · HubSpot CRM · Antigravity (Skills & MCP)' },
        { label: 'Forma de trabajo', value: 'Rápida adaptación a nuevos stacks y aporte inmediato en equipos ágiles' },
      ],
    },
    projects: {
      eyebrow: 'Trabajo destacado',
      title: 'Proyectos seleccionados',
      subtitle:
        'Proyectos reales y pruebas técnicas que demuestran arquitectura limpia, rendimiento y dominio en distintos ecosistemas.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'backend', label: 'Backend' },
      ],
      featuredBadge: 'Proyecto principal · Producción / Freelance',
      codeLabel: 'Ver repositorio',
      architectureLabel: 'Arquitectura y alcance',
      items: [
        {
          id: 'travel-app',
          title: 'Travel App — L&A Viajes y Aventuras',
          category: 'fullstack',
          featured: true,
          year: '2026',
          summary:
            'Plataforma web full stack para agencia de turismo con catálogo público de destinos y paquetes, panel administrativo CRUD, autenticación y soporte bilingüe (ES/EN).',
          highlights: [
            'Clean Architecture (domain, application, infrastructure)',
            'Next.js 16 App Router + Server Actions + API Routes',
            'Supabase (PostgreSQL, Auth y migraciones SQL)',
            'Tailwind CSS v4, SEO localizado y despliegue en Vercel',
          ],
          stack: ['Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS v4', 'i18n'],
          repo: 'https://github.com/Srubio-b/travel-app',
        },
        {
          id: 'turismla',
          title: 'Turismla',
          category: 'frontend',
          featured: false,
          year: '2025',
          summary:
            'Sitio web turístico de alto rendimiento construido con Astro, enfocado en tiempos de carga ultrarrápidos, diseño responsivo y optimización SEO.',
          stack: ['Astro', 'JavaScript', 'HTML5', 'CSS3'],
          repo: 'https://github.com/Srubio-b/Turismla',
        },
        {
          id: 'laravel',
          title: 'Aplicación Web Laravel',
          category: 'backend',
          featured: false,
          year: '2026',
          summary:
            'Aplicación web backend y full stack en PHP/Laravel siguiendo arquitectura MVC, endpoints RESTful, validaciones y persistencia relacional en SQL.',
          stack: ['PHP', 'Laravel', 'SQL', 'REST API'],
          repo: 'https://github.com/Srubio-b/prueba_tecnica_laravel',
        },
        {
          id: 'angular',
          title: 'Gestión de Garantías (Angular)',
          category: 'frontend',
          featured: false,
          year: '2026',
          summary:
            'Aplicación SPA para la gestión de garantías desarrollada en Angular y TypeScript con arquitectura modular de componentes y formularios reactivos.',
          stack: ['Angular', 'TypeScript', 'SPA', 'CSS3'],
          repo: 'https://github.com/Srubio-b/prueba-angular-garantias',
        },
        {
          id: 'form-nextjs',
          title: 'Next.js Interactive Forms',
          category: 'frontend',
          featured: false,
          year: '2023',
          summary:
            'Aplicación interactiva de manejo y validación de formularios construida con Next.js, React y TypeScript.',
          stack: ['Next.js', 'React', 'TypeScript'],
          repo: 'https://github.com/Srubio-b/form-nextJs',
        },
      ],
    },
    experience: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia y formación',
      subtitle: 'Experiencia práctica en producción, automatización de negocio y aprendizaje continuo.',
      roles: [
        {
          role: 'Desarrollador Web Full Stack (Freelance)',
          company: 'L&A Viajes y Aventuras — Travel App',
          period: 'Actualidad',
          bullets: [
            'Diseño y desarrollo end-to-end de la plataforma web con React, Next.js, TypeScript, Tailwind CSS y Supabase (PostgreSQL).',
            'Integración de flujos de desarrollo asistido por IA (Antigravity con Skills y servidores MCP) y automatización con n8n para acelerar entregas con calidad.',
          ],
        },
        {
          role: 'Analista de Desarrollo',
          company: 'Grupo Geard',
          period: 'Jul 2023 – Ago 2024',
          bullets: [
            'Administración, mantenimiento y evolución de 4+ sitios web corporativos en producción con WordPress, PHP, JavaScript, HTML5 y CSS3.',
            'Optimización de velocidad y estabilidad ante picos de tráfico mediante ajuste de plugins y recursos en servidores de DigitalOcean.',
            'Creación de workflows de automatización en HubSpot CRM para captación de leads y envío de correos, además de administración y respaldos en MySQL.',
          ],
        },
        {
          role: 'Desarrollador Full Stack (Práctica de Bootcamp)',
          company: 'PROtalento',
          period: 'Sep 2022 – Mar 2023',
          bullets: [
            'Desarrollo completo de un e-commerce durante 6 meses de formación práctica intensiva con Node.js, Express, EJS, HTML5, CSS3, Sass y JavaScript.',
            'Persistencia NoSQL con MongoDB e integración con Cloudinary para gestión multimedia.',
          ],
        },
      ],
      educationTitle: 'Educación y certificaciones',
      education: [
        { title: 'Análisis y Desarrollo de Software (Virtual)', org: 'SENA', year: '2026' },
        { title: 'Backend – Oracle DB', org: 'Oracle Next Education (ONE)', year: '2024' },
        { title: 'Desarrollo Web Full Stack', org: 'Educación IT', year: '2023' },
        { title: 'Metodologías Ágiles (Scrum)', org: 'CESDE (Comfama)', year: '2023' },
      ],
    },
    skills: {
      eyebrow: 'Capacidades',
      title: 'Stack técnico',
      subtitle: 'Versatilidad para adaptarme rápidamente al stack de tu equipo y entregar resultados en producción.',
      groups: [
        {
          name: 'Frontend',
          items: ['React', 'Next.js', 'TypeScript', 'Astro', 'Tailwind CSS', 'JavaScript (ES6+)', 'Angular', 'HTML5 / CSS3 / Sass'],
        },
        {
          name: 'Backend & APIs',
          items: ['Node.js', 'Express', 'PHP', 'Laravel', 'WordPress', 'APIs REST', 'EJS'],
        },
        {
          name: 'Bases de Datos (SQL & NoSQL)',
          items: ['PostgreSQL / Supabase', 'MySQL', 'MongoDB', 'Oracle DB', 'Modelado relacional y NoSQL'],
        },
        {
          name: 'Automatización, IA & Cloud',
          items: ['n8n', 'Antigravity (Skills & MCP)', 'Agentes de IA', 'HubSpot CRM', 'DigitalOcean', 'Cloudinary', 'Git / GitHub', 'Scrum'],
        },
      ],
    },
    contact: {
      eyebrow: 'Hablemos',
      title: '¿Buscas un desarrollador para tu equipo o proyecto?',
      subtitle:
        'Estoy disponible para oportunidades Full Stack (remotas o con disponibilidad de traslado) y proyectos freelance. Escríbeme directamente o descarga mi hoja de vida.',
      locationLabel: 'Ubicación',
      locationValue: 'Bello, Antioquia, Colombia (Remoto / Disponibilidad de traslado)',
      cvSectionLabel: 'Hojas de vida (ATS)',
      cvEsLabel: 'CV en Español (PDF)',
      cvEnLabel: 'Resume in English (PDF)',
      form: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre',
        email: 'Correo electrónico',
        emailPlaceholder: 'tu@empresa.com',
        subject: 'Asunto',
        subjectPlaceholder: 'Vacante Full Stack / Proyecto web',
        message: 'Mensaje',
        messagePlaceholder: 'Cuéntame sobre el equipo, el rol o el proyecto...',
        submit: 'Enviar mensaje',
        sending: 'Enviando...',
        success: 'Mensaje enviado correctamente. Te responderé muy pronto.',
        error: 'No se pudo enviar el mensaje. Puedes escribirme directamente a santiago.rubio.baena.22@gmail.com.',
      },
    },
    footer: {
      rights: 'Construido por Santiago Rubio Baena.',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Tech Stack',
      contact: 'Contact',
      downloadCv: 'Download CV',
    },
    hero: {
      badge: 'Open to Full Stack Roles · Remote / Relocation',
      title: 'Building modern, scalable web applications powered by AI automation.',
      subtitle:
        "I'm Santiago Rubio, a Full Stack Web Developer working across React, Next.js, TypeScript, Node.js, PHP/Laravel, and SQL & NoSQL databases — combining n8n workflow automation with modern AI-assisted engineering (Antigravity with Skills & MCP servers).",
      ctaPrimary: 'View projects',
      ctaSecondary: 'Download Resume (PDF)',
      panelTitle: 'Engineering focus',
      panelItems: [
        { label: 'Modern Frontend', value: 'React · Next.js · TypeScript · Astro · Tailwind' },
        { label: 'Backend & Data', value: 'Node.js · Laravel · SQL & NoSQL (MySQL, PostgreSQL, MongoDB)' },
        { label: 'Automation & AI', value: 'n8n · HubSpot CRM · Antigravity (Skills & MCP)' },
        { label: 'Team Fit', value: 'Fast learner who adapts quickly to new stacks in agile teams' },
      ],
    },
    projects: {
      eyebrow: 'Selected work',
      title: 'Featured projects',
      subtitle:
        'Production applications and technical showcases demonstrating clean architecture, performance, and cross-stack versatility.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'backend', label: 'Backend' },
      ],
      featuredBadge: 'Flagship Project · Production / Freelance',
      codeLabel: 'View repository',
      architectureLabel: 'Architecture & scope',
      items: [
        {
          id: 'travel-app',
          title: 'Travel App — L&A Viajes y Aventuras',
          category: 'fullstack',
          featured: true,
          year: '2026',
          summary:
            'Full-stack travel agency web platform featuring a public destinations & packages catalog, admin CRUD dashboard, authentication, and bilingual support (ES/EN).',
          highlights: [
            'Clean Architecture (domain, application, infrastructure)',
            'Next.js 16 App Router + Server Actions + API Routes',
            'Supabase (PostgreSQL, Auth & SQL migrations)',
            'Tailwind CSS v4, localized SEO & Vercel deployment',
          ],
          stack: ['Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS v4', 'i18n'],
          repo: 'https://github.com/Srubio-b/travel-app',
        },
        {
          id: 'turismla',
          title: 'Turismla',
          category: 'frontend',
          featured: false,
          year: '2025',
          summary:
            'High-performance tourism landing page and web catalog built with Astro, focused on fast load times, responsive UI, and SEO optimization.',
          stack: ['Astro', 'JavaScript', 'HTML5', 'CSS3'],
          repo: 'https://github.com/Srubio-b/Turismla',
        },
        {
          id: 'laravel',
          title: 'Laravel Web Application',
          category: 'backend',
          featured: false,
          year: '2026',
          summary:
            'Backend & full-stack PHP/Laravel web application implementing MVC architecture, RESTful endpoints, validation, and relational SQL persistence.',
          stack: ['PHP', 'Laravel', 'SQL', 'REST API'],
          repo: 'https://github.com/Srubio-b/prueba_tecnica_laravel',
        },
        {
          id: 'angular',
          title: 'Warranty Management (Angular)',
          category: 'frontend',
          featured: false,
          year: '2026',
          summary:
            'Single-page warranty management application built with Angular and TypeScript using modular components and reactive forms.',
          stack: ['Angular', 'TypeScript', 'SPA', 'CSS3'],
          repo: 'https://github.com/Srubio-b/prueba-angular-garantias',
        },
        {
          id: 'form-nextjs',
          title: 'Next.js Interactive Forms',
          category: 'frontend',
          featured: false,
          year: '2023',
          summary:
            'Interactive form handling and client-side validation application built with Next.js, React, and TypeScript.',
          stack: ['Next.js', 'React', 'TypeScript'],
          repo: 'https://github.com/Srubio-b/form-nextJs',
        },
      ],
    },
    experience: {
      eyebrow: 'Background',
      title: 'Experience & education',
      subtitle: 'Hands-on production experience, business workflow automation, and continuous learning.',
      roles: [
        {
          role: 'Freelance Full Stack Web Developer',
          company: 'L&A Viajes y Aventuras — Travel App',
          period: 'Present',
          bullets: [
            'Designing and developing the Travel App web platform end-to-end with React, Next.js, TypeScript, Tailwind CSS, and Supabase (PostgreSQL).',
            'Leveraging AI-assisted engineering workflows (Antigravity with Skills & MCP servers) and n8n automation to ship clean code faster.',
          ],
        },
        {
          role: 'Development Analyst',
          company: 'Grupo Geard',
          period: 'Jul 2023 – Aug 2024',
          bullets: [
            'Developed, maintained, and optimized 4+ production corporate websites with WordPress, PHP, JavaScript, HTML5, and CSS3.',
            'Improved load speed and stability during traffic spikes via plugin optimization and DigitalOcean server resource tuning.',
            'Built HubSpot CRM automation workflows for lead capture and email campaigns, alongside MySQL database maintenance and backups.',
          ],
        },
        {
          role: 'Full Stack Developer (Bootcamp Capstone)',
          company: 'PROtalento',
          period: 'Sep 2022 – Mar 2023',
          bullets: [
            'Built an end-to-end e-commerce application over a 6-month intensive bootcamp using Node.js, Express, EJS, HTML5, CSS3, Sass, and JavaScript.',
            'Implemented NoSQL persistence with MongoDB and integrated Cloudinary for media asset storage.',
          ],
        },
      ],
      educationTitle: 'Education & certifications',
      education: [
        { title: 'Software Analysis and Development (Online)', org: 'SENA', year: '2026' },
        { title: 'Backend Development & Oracle DB', org: 'Oracle Next Education (ONE)', year: '2024' },
        { title: 'Full Stack Web Development', org: 'Educación IT', year: '2023' },
        { title: 'Agile Methodologies (Scrum)', org: 'CESDE (Comfama)', year: '2023' },
      ],
    },
    skills: {
      eyebrow: 'Capabilities',
      title: 'Technical stack',
      subtitle: 'Versatile engineering foundation built to ramp up quickly on any team stack and ship reliable software.',
      groups: [
        {
          name: 'Frontend',
          items: ['React', 'Next.js', 'TypeScript', 'Astro', 'Tailwind CSS', 'JavaScript (ES6+)', 'Angular', 'HTML5 / CSS3 / Sass'],
        },
        {
          name: 'Backend & APIs',
          items: ['Node.js', 'Express', 'PHP', 'Laravel', 'WordPress', 'REST APIs', 'EJS'],
        },
        {
          name: 'Databases (SQL & NoSQL)',
          items: ['PostgreSQL / Supabase', 'MySQL', 'MongoDB', 'Oracle DB', 'Relational & NoSQL modeling'],
        },
        {
          name: 'Automation, AI & Cloud',
          items: ['n8n', 'Antigravity (Skills & MCP)', 'AI Coding Agents', 'HubSpot CRM', 'DigitalOcean', 'Cloudinary', 'Git / GitHub', 'Scrum'],
        },
      ],
    },
    contact: {
      eyebrow: "Let's connect",
      title: 'Looking for a Full Stack developer for your team?',
      subtitle:
        "I'm open to Full Stack engineering roles (remote or relocation) and freelance web projects. Send me a message directly or download my resume.",
      locationLabel: 'Location',
      locationValue: 'Bello, Antioquia, Colombia (Remote / Open to relocation)',
      cvSectionLabel: 'ATS-Friendly Resumes',
      cvEsLabel: 'CV en Español (PDF)',
      cvEnLabel: 'Resume in English (PDF)',
      form: {
        name: 'Name',
        namePlaceholder: 'Your name',
        email: 'Email',
        emailPlaceholder: 'you@company.com',
        subject: 'Subject',
        subjectPlaceholder: 'Full Stack role / Web project',
        message: 'Message',
        messagePlaceholder: 'Tell me about your team, role, or project...',
        submit: 'Send message',
        sending: 'Sending...',
        success: 'Message sent successfully. I will get back to you soon.',
        error: 'Could not send message. Feel free to email me directly at santiago.rubio.baena.22@gmail.com.',
      },
    },
    footer: {
      rights: 'Built by Santiago Rubio Baena.',
    },
  },
};
