const express = require("express");
const site = require("../data/portfolio");

const router = express.Router();

router.get("/", (_, res) => {
  res.render("home", {
    pageTitle: "Inicio",
    pageDescription: site.description,
    active: "home"
  });
});

router.get("/about", (req, res) => {
  res.render("nosotros", {
    pageTitle: "Nosotros",
    pageDescription:
      "Conoce a los tres integrantes de F.A.I.L y consulta sus currículums.",
    active: "about",
    layout: "partes"
  });
});

// Datos de los CV en JSON, por si se quieren consultar aparte.
router.get("/api/integrantes", (req, res) => {
  res.json({
    count: site.members.length,
    members: site.members
  });
});

module.exports = router;
