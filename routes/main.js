const express = require("express");
const site = require("../data/portfolio");
const { getGithubRepos } = require("../services/github");
const { saveMessage } = require("../services/messages");

const router = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function page(title, description, active, extra = {}) {
  return {
    pageTitle: title,
    pageDescription: description,
    active,
    ...extra
  };
}

function validateContact(body) {
  const values = {
    nombre: String(body.nombre || "").trim(),
    email: String(body.email || "").trim(),
    mensaje: String(body.mensaje || "").trim()
  };

  const errors = {};

  if (values.nombre.length < 2) {
    errors.nombre = "Escribe tu nombre (mínimo 2 caracteres).";
  } else if (values.nombre.length > 80) {
    errors.nombre = "El nombre no puede superar los 80 caracteres.";
  }

  if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "Introduce un correo electrónico válido.";
  } else if (values.email.length > 160) {
    errors.email = "El correo es demasiado largo.";
  }

  if (values.mensaje.length < 10) {
    errors.mensaje = "Cuéntanos un poco más (mínimo 10 caracteres).";
  } else if (values.mensaje.length > 2000) {
    errors.mensaje = "El mensaje no puede superar los 2000 caracteres.";
  }

  return { values, errors };
}

router.get("/", (req, res) => {
  const featured = site.projects.filter((project) => project.featured);

  res.render(
    "home",
    page("Inicio", site.description, "home", {
      homeProjects: featured.length ? featured : site.projects.slice(0, 3)
    })
  );
});

router.get("/integrantes", (req, res) => {
  res.render(
    "integrantes",
    page(
      "Integrantes",
      "Conoce al equipo de F.A.I.L: tres perfiles que combinan desarrollo full-stack, sistemas y frontend. Consulta sus currículums, formación y experiencia.",
      "team"
    )
  );
});

router.get("/proyectos", async (req, res) => {
  const github = await getGithubRepos(site.githubUser);

  res.render(
    "proyectos",
    page(
      "Proyectos",
      "Una selección de proyectos web y de software del colectivo F.A.I.L, más los últimos repositorios publicados en GitHub.",
      "projects",
      {
        projects: site.projects,
        categories: site.projectCategories,
        github
      }
    )
  );
});

router.get("/contacto", (req, res) => {
  res.render(
    "contacto",
    page(
      "Contacto",
      "¿Tienes una idea, una propuesta o simplemente quieres saludar? Escríbenos y te respondemos en 24–48 horas.",
      "contact",
      {
        sent: false,
        errors: {},
        values: {},
        formError: null
      }
    )
  );
});

router.post("/contacto", async (req, res) => {
  // Honeypot: si un bot rellena este campo, ignoramos el envío.
  if (String(req.body.empresa || "").trim()) {
    return res.render(
      "contacto",
      page("Contacto", "Mensaje recibido.", "contact", {
        sent: true,
        errors: {},
        values: { nombre: "amigo" },
        formError: null
      })
    );
  }

  const { values, errors } = validateContact(req.body);

  if (Object.keys(errors).length > 0) {
    return res.status(422).render(
      "contacto",
      page("Contacto", "Revisa el formulario para enviar tu mensaje.", "contact", {
        sent: false,
        errors,
        values,
        formError: null
      })
    );
  }

  try {
    await saveMessage(values);

    return res.render(
      "contacto",
      page("Contacto", "Mensaje recibido. Gracias por escribir.", "contact", {
        sent: true,
        errors: {},
        values: { nombre: values.nombre },
        formError: null
      })
    );
  } catch (error) {
    console.error("No se pudo guardar el mensaje de contacto:", error);

    return res.status(500).render(
      "contacto",
      page("Contacto", "No se pudo enviar el mensaje.", "contact", {
        sent: false,
        errors: {},
        values,
        formError:
          "Ha ocurrido un problema al guardar tu mensaje. Inténtalo de nuevo en unos minutos."
      })
    );
  }
});

router.get("/api/proyectos", (req, res) => {
  res.json({
    ok: true,
    count: site.projects.length,
    data: site.projects
  });
});

router.get("/api/estado", (req, res) => {
  res.json({
    ok: true,
    status: "online",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
