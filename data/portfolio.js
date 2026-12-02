
const cvs = require("./cvs.json");

const site = {
  name: "F.A.I.L",
  tagline: "Colectivo de desarrollo web y creatividad digital",
  description:
    "Tres mentes, un objetivo: diseñar y construir webs rápidas, accesibles y con personalidad. Sin plantillas de serie y sin ruido.",
  email: cvs.members[0].email,
  location: "Madrid, España",
  availability: "Disponibles para nuevos proyectos",
  responseTime: "24–48 h laborables",
  github: "https://github.com/H4ll3yDev",
  githubUser: "H4ll3yDev",
  images: {
    logoMain: {
      src: "/img/logo-main.png",
      alt: "Logotipo principal de F.A.I.L"
    },
    logoNeon: {
      src: "/img/logo-neon.png",
      alt: "Logotipo neón de F.A.I.L"
    },
    robot: {
      src: "/img/robot.png",
      alt: "Pegatina chibi del robot F.A.I.L"
    },
    pilot: {
      src: "/img/robot-pilot.png",
      alt: "Robot F.A.I.L pilotando un avión azul"
    }
  },
  nav: [
    { id: "home", label: "Inicio", href: "/" },
    { id: "team", label: "Integrantes", href: "/#integrantes" },
    { id: "about", label: "Nosotros", href: "/about" }
  ],
  social: [
    { label: "GitHub", href: "https://github.com/H4ll3yDev" },
    { label: "Email", href: `mailto:${cvs.members[0].email}` }
  ],
  stats: [
    { value: "03", label: "Integrantes" },
    { value: "03", label: "Perfiles" },
    { value: "02", label: "Layouts" },
    { value: "01", label: "Objetivo común" }
  ],
  services: [
    {
      number: "01",
      title: "Sitios web",
      description:
        "Webs dinámicas, rápidas y fáciles de mantener. Del primer wireframe al despliegue, cuidando cada estado y cada detalle.",
      tags: ["Node.js", "Express", "Handlebars", "SSR"]
    },
    {
      number: "02",
      title: "Interfaces",
      description:
        "Diseño de interfaces claras, responsive y accesibles. Menos adornos, más jerarquía, ritmo y acciones evidentes.",
      tags: ["UI/UX", "Responsive", "Accesibilidad", "Sistemas"]
    },
    {
      number: "03",
      title: "APIs & datos",
      description:
        "Conectamos tu web con bases de datos, servicios externos y APIs. Contenido que se actualiza sin tocar una línea de HTML.",
      tags: ["REST", "Integraciones", "Datos", "Rendimiento"]
    }
  ],
  values: [
    {
      number: "01",
      title: "Curiosidad primero",
      description:
        "Investigamos antes de escribir la primera línea. Entender el problema es la mitad del trabajo."
    },
    {
      number: "02",
      title: "Código legible",
      description:
        "Lo que no se entiende, no se mantiene. Preferimos soluciones simples, nombradas con criterio y fáciles de revisar."
    },
    {
      number: "03",
      title: "Diseño con intención",
      description:
        "Cada espacio, color y movimiento tiene una razón. Si no aporta, fuera."
    }
  ],
  members: cvs.members,
  projectCategories: ["Todos", "Web", "Software", "Experimentos"],
  projects: [
    {
      index: "01",
      id: "fail-portfolio",
      title: "F.A.I.L Portfolio",
      category: "Web",
      year: "2026",
      description:
        "El sitio que estás viendo: una web dinámica construida con Express y Handlebars, datos centralizados y una identidad visual propia.",
      tags: ["Node.js", "Express", "Handlebars"],
      url: "https://github.com/H4ll3yDev/F.A.I.L-Portfolio",
      featured: true,
      theme: "cyan",
      glyph: "✦",
      status: "En vivo"
    },
    {
      index: "02",
      id: "nebritravel",
      title: "nebriTravel",
      category: "Web",
      year: "2025",
      description:
        "Landing de una agencia de viajes con maquetación responsive, jerarquía editorial y una paleta cálida que invita a quedarse.",
      tags: ["HTML", "CSS", "Responsive"],
      url: "https://github.com/H4ll3yDev/nebriTravel",
      featured: true,
      theme: "magenta",
      glyph: "→",
      status: "Publicado"
    },
    {
      index: "03",
      id: "tomorrowland",
      title: "Tomorrowland",
      category: "Web",
      year: "2025",
      description:
        "Página de evento inspirada en un festival: composición a pantalla completa, tipografía grande y mucha energía visual.",
      tags: ["HTML", "CSS", "Layout"],
      url: "https://github.com/H4ll3yDev/Tomorrowland",
      featured: true,
      theme: "violet",
      glyph: "◐",
      status: "Publicado"
    },
    {
      index: "04",
      id: "blackjack",
      title: "BlackJack",
      category: "Software",
      year: "2025",
      description:
        "Juego de cartas en Java con lógica de turnos, baraja y reglas. Un clásico para practicar programación orientada a objetos.",
      tags: ["Java", "POO", "Lógica"],
      url: "https://github.com/H4ll3yDev/BlackJack",
      featured: false,
      theme: "blue",
      glyph: "♠",
      status: "Publicado"
    },
    {
      index: "05",
      id: "rpg-xmen",
      title: "RPG-Xmen",
      category: "Software",
      year: "2025",
      description:
        "RPG por turnos con personajes, combate y progresión. Un proyecto para explorar arquitectura, estado y game design.",
      tags: ["Java", "POO", "Game design"],
      url: "https://github.com/H4ll3yDev/RPG-Xmen",
      featured: false,
      theme: "indigo",
      glyph: "⚡",
      status: "Publicado"
    },
    {
      index: "06",
      id: "proyectos-html",
      title: "Proyectos HTML",
      category: "Experimentos",
      year: "2024",
      description:
        "Colección de ejercicios de maquetación y fundamentos web: HTML semántico, CSS y pequeñas interacciones.",
      tags: ["HTML", "CSS", "Fundamentos"],
      url: "https://github.com/H4ll3yDev/Proyectos-HTML",
      featured: false,
      theme: "ice",
      glyph: "⌘",
      status: "Archivo"
    }
  ],

  // Repositorios públicos de los integrantes (instantánea de GitHub).
  githubProjects: [
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "F.A.I.L-Portfolio",
      url: "https://github.com/H4ll3yDev/F.A.I.L-Portfolio",
      language: "CSS",
      description: "Un portfolio grupal de los miembros de F.A.I.L"
    },
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "nebriTravel",
      url: "https://github.com/H4ll3yDev/nebriTravel",
      language: "CSS"
    },
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "BlackJack",
      url: "https://github.com/H4ll3yDev/BlackJack",
      language: "Java"
    },
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "RPG-Xmen",
      url: "https://github.com/H4ll3yDev/RPG-Xmen",
      language: "Java"
    },
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "Tomorrowland",
      url: "https://github.com/H4ll3yDev/Tomorrowland",
      language: "HTML"
    },
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "HTML-1-EV",
      url: "https://github.com/H4ll3yDev/HTML-1-EV",
      language: "HTML"
    },
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "HTML-2-EV",
      url: "https://github.com/H4ll3yDev/HTML-2-EV",
      language: "HTML"
    },
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "HTML-3-EV",
      url: "https://github.com/H4ll3yDev/HTML-3-EV",
      language: "HTML"
    },
    {
      owner: "Jarod Mena",
      ownerUrl: "https://github.com/H4ll3yDev",
      name: "Proyectos-HTML",
      url: "https://github.com/H4ll3yDev/Proyectos-HTML",
      language: "HTML"
    },
    {
      owner: "Marcos Torregrosa",
      ownerUrl: "https://github.com/Marcostorregrosa",
      name: "La-Vaguada",
      url: "https://github.com/Marcostorregrosa/La-Vaguada",
      language: "HTML"
    }
  ]
};

module.exports = site;
