/*
 * Datos centrales del sitio.
 *
 * Todo lo que se muestra en las vistas sale de este fichero (o de la API de
 * GitHub, en la página de proyectos). Cambia nombres, bios, enlaces y
 * proyectos por los datos reales del equipo.
 *
 * Los cuatro integrantes que aparecen aquí son contenido de ejemplo para que
 * el diseño se vea completo desde el primer arranque.
 */
const site = {
  name: "F.A.I.L",
  tagline: "Colectivo de desarrollo web",
  description:
    "Cuatro mentes, un objetivo: diseñar y construir webs rápidas, accesibles y con personalidad. Sin plantillas de serie y sin ruido.",
  email: "hola@fail.dev",
  location: "Madrid · Trabajo en remoto",
  availability: "Disponibles para nuevos proyectos",
  responseTime: "24–48 h laborables",
  github: "https://github.com/H4ll3yDev",
  githubUser: "H4ll3yDev",
  nav: [
    { id: "home", label: "Inicio", href: "/" },
    { id: "team", label: "Integrantes", href: "/integrantes" },
    { id: "projects", label: "Proyectos", href: "/proyectos" },
    { id: "contact", label: "Contacto", href: "/contacto" }
  ],
  social: [
    { label: "GitHub", href: "https://github.com/H4ll3yDev" },
    { label: "Email", href: "mailto:hola@fail.dev" }
  ],
  stats: [
    { value: "04", label: "Integrantes" },
    { value: "06", label: "Proyectos publicados" },
    { value: "03", label: "Disciplinas" },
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
  members: [
    {
      name: "Jarod Mena",
      role: "Full-stack developer",
      initials: "JM",
      tone: "lime",
      bio: "Disfruta igual diseñando una API que puliendo una animación. Si hay un bug, hay una historia que contar.",
      skills: ["Node.js", "Express", "Handlebars", "APIs"],
      links: [{ label: "GitHub", href: "https://github.com/H4ll3yDev" }]
    },
    {
      name: "Lucía Ferrer",
      role: "Diseño & frontend",
      initials: "LF",
      tone: "orange",
      bio: "Le obsesionan los detalles que casi no se ven: espaciados, estados de foco y esa sensación de que todo funciona.",
      skills: ["HTML", "CSS", "JavaScript", "UI/UX"],
      links: []
    },
    {
      name: "Mateo Ruiz",
      role: "Backend & datos",
      initials: "MR",
      tone: "violet",
      bio: "Construye la parte invisible del producto: modelos de datos, validaciones y APIs que no fallan cuando las miras de cerca.",
      skills: ["Node.js", "REST", "MongoDB", "Testing"],
      links: []
    },
    {
      name: "Sofía Vidal",
      role: "Creative developer",
      initials: "SV",
      tone: "blue",
      bio: "Mezcla código, motion y tipografía para que una web no solo funcione: también se recuerde.",
      skills: ["Canvas", "SVG", "GSAP", "Accesibilidad"],
      links: []
    }
  ],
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
      theme: "lime",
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
      theme: "orange",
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
      theme: "red",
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
      theme: "sand",
      glyph: "⌘",
      status: "Archivo"
    }
  ]
};

module.exports = site;
