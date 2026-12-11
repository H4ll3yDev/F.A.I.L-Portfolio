const express = require("express");
const site = require("../data/portfolio");

const router = express.Router();

router.get("/", (_req, res) => {
  res.render("home", {
    layout: "main",
    pageTitle: "Inicio",
    pageDescription: site.description,
    active: "home"
  });
});

router.get("/about", (_req, res) => {
  res.render("nosotros", {
    layout: "partes",
    pageTitle: "Nosotros",
    pageDescription: `Conoce al equipo de ${site.name}: perfiles, experiencia y curriculums.`,
    active: "about"
  });
});

router.get("/api/integrantes", (_req, res) => {
  res.json({
    name: site.name,
    members: site.members
  });
});

module.exports = router;
