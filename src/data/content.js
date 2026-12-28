// Contenido del CV. Los campos con { es, en } se resuelven con tx() desde useLang().
export const personalInfo = {
  name: "Matías González",
  role: {
    es: "Estudiante de Ingeniería en Informática — Mención Desarrollo Software",
    en: "Computer Engineering Student — Software Development Major"
  },
  institution: "Duoc UC",
  bio: {
    es: "Apasionado por el desarrollo web frontend y backend, creando aplicaciones modernas, escalables y con excelente experiencia de usuario. Estudiante activo en Duoc UC con sólidos conocimientos en JavaScript, TypeScript, React, Next.js y bases de datos.",
    en: "Passionate about frontend and backend web development, building modern, scalable applications with excellent user experience. Active student at Duoc UC with solid skills in JavaScript, TypeScript, React, Next.js and databases."
  },
  github: "https://github.com/wsk4",
  avatar: "https://avatars.githubusercontent.com/u/173819587?v=4&s=640",
  email: "maa.gonzalezva@gmail.com",
  location: { es: "Chile", en: "Chile" }
};

export const navSections = [
  { id: "inicio", es: "Currículum", en: "Resume" },
  { id: "sobre-mi", es: "Sobre mí", en: "About" },
  { id: "educacion", es: "Educación", en: "Education" },
  { id: "experiencia", es: "Experiencia", en: "Experience" },
  { id: "habilidades", es: "Habilidades", en: "Skills" },
  { id: "proyectos", es: "Proyectos", en: "Projects" },
  { id: "contacto", es: "Contacto", en: "Contact" }
];

export const educationList = [
  {
    degree: {
      es: "Ingeniería en Informática con mención en Desarrollo Software",
      en: "Computer Engineering with a major in Software Development"
    },
    institution: "Duoc UC",
    period: { es: "En curso", en: "In progress" },
    description: {
      es: "Formación profesional enfocada en el diseño, arquitectura y construcción de software robusto, arquitecturas modernas, bases de datos y metodologías ágiles.",
      en: "Professional training focused on the design, architecture and construction of robust software, modern architectures, databases and agile methodologies."
    }
  }
];

export const experienceList = [
  {
    role: {
      es: "Desarrollador Full Stack / Frontend (Proyectos Personales y Académicos)",
      en: "Full Stack / Frontend Developer (Personal & Academic Projects)"
    },
    period: { es: "2024 — Presente", en: "2024 — Present" },
    company: { es: "GitHub / Proyectos Independientes", en: "GitHub / Independent Projects" },
    description: {
      es: "Creación de arquitecturas web completas, Single Page Applications (SPA), Progressive Web Apps (PWA) y optimización de interfaces usando React, Next.js, Tailwind CSS y Node.js.",
      en: "Building complete web architectures, Single Page Applications (SPAs), Progressive Web Apps (PWAs) and interface optimization using React, Next.js, Tailwind CSS and Node.js."
    }
  }
];

export const skillsList = [
  { category: { es: "Frontend", en: "Frontend" }, items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 / CSS3", "Material UI"] },
  { category: { es: "Backend & Base de Datos", en: "Backend & Databases" }, items: ["Node.js", "Express", "Prisma ORM", "PostgreSQL", "Kafka", "RabbitMQ"] },
  { category: { es: "DevOps & Herramientas", en: "DevOps & Tools" }, items: ["Git & GitHub", "CI/CD con GitHub Actions", "Docker", "Vite", "Gemini API", "Postman"] },
  { category: { es: "Lenguajes", en: "Languages" }, items: ["TypeScript", "JavaScript", "Python", "Java", "Kotlin", "SQL", "Shell"] }
];

export const projectsList = [
  {
    title: "Vidal Store",
    description: {
      es: "Plataforma E-commerce en microservicios con catálogo de productos, carrito de compras, gestión de órdenes, pasarela simulada y comunicación entre servicios mediante Kafka y RabbitMQ.",
      en: "Microservices e-commerce platform with product catalog, shopping cart, order management, simulated payment gateway and service communication via Kafka and RabbitMQ."
    },
    tags: ["React", "TypeScript", "Kafka", "RabbitMQ", "Docker"],
    github: "https://github.com/wsk4/vidalstore",
    demo: "https://wsk4.github.io/vidalstore/"
  },
  {
    title: "Gestión de Gastos para Eventos",
    description: {
      es: "PWA mobile-first optimizada para producción de eventos con escaneo de boletas mediante IA (Gemini API), Prisma y PostgreSQL.",
      en: "Mobile-first PWA for event production with AI receipt scanning (Gemini API), Prisma and PostgreSQL."
    },
    tags: ["Next.js 16", "TypeScript", "Tailwind v4", "Prisma", "Gemini IA"],
    github: "https://github.com/wsk4/gestion-gastos",
    demo: "https://github.com/wsk4/gestion-gastos"
  },
  {
    title: "CGV Pro — Landing Page",
    description: {
      es: "Single Page Application corporativa para productora de eventos en Chile, construida con React, Material UI y Tailwind CSS.",
      en: "Corporate Single Page Application for an event production company in Chile, built with React, Material UI and Tailwind CSS."
    },
    tags: ["React", "Vite", "MUI", "Tailwind CSS"],
    github: "https://github.com/wsk4/CGV-pro",
    demo: "https://wsk4.github.io/CGV-pro/"
  }
];

// Cadenas de interfaz (títulos, botones, etc.)
export const ui = {
  es: {
    navLabel: "Navegación principal",
    themeLabel: "Cambiar tema",
    langLabel: "Cambiar idioma",
    badge: "Estudiante de Ingeniería en Informática — Duoc UC",
    greeting: "Hola, soy",
    ctaProjects: "Ver proyectos",
    ctaContact: "Contactar",
    downloadCv: "Descargar CV (PDF)",
    github: "GitHub",
    aboutTitle: "Sobre mí",
    aboutP1a: "Soy ",
    aboutP1b: ", estudiante de Ingeniería en Informática con mención en Desarrollo Software en ",
    aboutP1c: ".",
    aboutP2: "Me apasiona construir aplicaciones web modernas, performantes y centradas en el usuario. Disfruto resolver problemas complejos de arquitectura, implementar funcionalidades avanzadas y crear interfaces atractivas.",
    aboutP3: "Busco oportunidades para aplicar mis conocimientos técnicos en entornos profesionales y contribuir al desarrollo de soluciones de software de calidad.",
    educationTitle: "Educación",
    experienceTitle: "Experiencia",
    skillsTitle: "Habilidades Técnicas",
    projectsTitle: "Proyectos Destacados",
    code: "Código",
    demo: "Demo",
    contactTitle: "¿Hablamos?",
    contactText: "Me encantaría conversar sobre oportunidades profesionales, proyectos de software o cualquier idea interesante.",
    sendEmail: "Enviar correo",
    viewGithub: "Ver GitHub",
    footer: (y) => `© ${y} Matías González (wsk4). Estudiante de Ingeniería en Informática en Duoc UC.`,
    skipLink: "Saltar al contenido",
    printTitle: "Currículum Vitae — Matías González"
  },
  en: {
    navLabel: "Main navigation",
    themeLabel: "Toggle theme",
    langLabel: "Switch language",
    badge: "Computer Engineering Student — Duoc UC",
    greeting: "Hi, I'm",
    ctaProjects: "View projects",
    ctaContact: "Contact",
    downloadCv: "Download CV (PDF)",
    github: "GitHub",
    aboutTitle: "About me",
    aboutP1a: "I'm ",
    aboutP1b: ", a Computer Engineering student with a Software Development major at ",
    aboutP1c: ".",
    aboutP2: "I'm passionate about building modern, high-performance web applications centered on the user. I enjoy solving complex architecture problems, implementing advanced features and creating attractive interfaces.",
    aboutP3: "I'm looking for opportunities to apply my technical skills in professional environments and contribute to building high-quality software solutions.",
    educationTitle: "Education",
    experienceTitle: "Experience",
    skillsTitle: "Technical Skills",
    projectsTitle: "Featured Projects",
    code: "Code",
    demo: "Demo",
    contactTitle: "Let's talk!",
    contactText: "I'd love to chat about professional opportunities, software projects or any interesting idea.",
    sendEmail: "Send email",
    viewGithub: "View on GitHub",
    footer: (y) => `© ${y} Matías González (wsk4). Computer Engineering student at Duoc UC.`,
    skipLink: "Skip to content",
    printTitle: "Resume — Matías González"
  }
};
