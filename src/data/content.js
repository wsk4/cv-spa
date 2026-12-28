export const personalInfo = {
  name: "Matías González",
  role: "Estudiante de Ingeniería en Informática — Mención Desarrollo Software",
  institution: "Duoc UC",
  bio: "Apasionado por el desarrollo web frontend y backend, creando aplicaciones modernas, escalables y con excelente experiencia de usuario. Estudiante activo en Duoc UC con sólidos conocimientos en JavaScript, TypeScript, React, Next.js y bases de datos.",
  github: "https://github.com/wsk4",
  email: "maa.gonzalezva@gmail.com",
  location: "Chile"
};

export const navSections = [
  { id: "inicio", label: "Currículum" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "educacion", label: "Educación" },
  { id: "experiencia", label: "Experiencia" },
  { id: "habilidades", label: "Habilidades" },
  { id: "proyectos", label: "Proyectos" },
  { id: "contacto", label: "Contacto" }
];

export const educationList = [
  {
    degree: "Ingeniería en Informática con mención en Desarrollo Software",
    institution: "Duoc UC",
    period: "En curso",
    description: "Formación profesional enfocada en el diseño, arquitectura y construcción de software robusto, arquitecturas modernas, bases de datos y metodologías ágiles."
  }
];

export const experienceList = [
  {
    role: "Desarrollador Full Stack / Frontend (Proyectos Personales y Académicos)",
    period: "2024 — Presente",
    company: "GitHub / Proyectos Independientes",
    description: "Creación de arquitecturas web completas, Single Page Applications (SPA), Progressive Web Apps (PWA) y optimización de interfaces usando React, Next.js, Tailwind CSS y Node.js."
  }
];

export const skillsList = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 / CSS3", "Material UI"] },
  { category: "Backend & Base de Datos", items: ["Node.js", "Express", "Prisma ORM", "PostgreSQL", "Kafka", "RabbitMQ"] },
  { category: "DevOps & Herramientas", items: ["Git & GitHub", "CI/CD con GitHub Actions", "Docker", "Vite", "Gemini API", "Postman"] },
  { category: "Lenguajes", items: ["TypeScript", "JavaScript", "Python", "Java", "Kotlin", "SQL", "Shell"] }
];

export const projectsList = [
  {
    title: "Vidal Store",
    description: "Plataforma E-commerce en microservicios con catálogo de productos, carrito de compras, gestión de órdenes, pasarela simulada y comunicación entre servicios mediante Kafka y RabbitMQ.",
    tags: ["React", "TypeScript", "Kafka", "RabbitMQ", "Docker"],
    github: "https://github.com/wsk4/vidalstore",
    demo: "https://wsk4.github.io/vidalstore/"
  },
  {
    title: "Gestión de Gastos para Eventos",
    description: "PWA mobile-first optimizada para producción de eventos con escaneo de boletas mediante IA (Gemini API), Prisma y PostgreSQL.",
    tags: ["Next.js 16", "TypeScript", "Tailwind v4", "Prisma", "Gemini IA"],
    github: "https://github.com/wsk4/gestion-gastos",
    demo: "https://github.com/wsk4/gestion-gastos"
  },
  {
    title: "CGV Pro — Landing Page",
    description: "Single Page Application corporativa para productora de eventos en Chile, construida con React, Material UI y Tailwind CSS.",
    tags: ["React", "Vite", "MUI", "Tailwind CSS"],
    github: "https://github.com/wsk4/CGV-pro",
    demo: "https://wsk4.github.io/CGV-pro/"
  }
];
