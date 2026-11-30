const path = require("node:path");
const express = require("express");
const exphbs = require("express-handlebars");
const site = require("./data/portfolio");
const routes = require("./routes/main");

const app = express();
const isProduction = process.env.NODE_ENV === "production";
const PORT = Number(process.env.PORT) || 3000;

// La caché de vistas es propia de producción. En desarrollo queremos ver los
// cambios de los .handlebars al recargar (igual que explica el PDF).
if (isProduction) {
  app.enable("view cache");
}

app.disable("x-powered-by");

/* --------------------------------------------------------------------------
 * Configuración de Handlebars
 * -------------------------------------------------------------------------- */

app.engine(
  "handlebars",
  exphbs.engine({
    helpers: {
      eq(a, b) {
        return a === b;
      },
      year() {
        return new Date().getFullYear();
      }
    }
  })
);

app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

/* --------------------------------------------------------------------------
 * Middlewares generales
 * -------------------------------------------------------------------------- */

app.use(
  express.static(path.join(__dirname, "public"), {
    maxAge: isProduction ? "7d" : 0
  })
);

app.use(express.urlencoded({ extended: true, limit: "20kb" }));

// Datos disponibles en todas las vistas y layouts.
app.use((req, res, next) => {
  res.locals.site = site;
  res.locals.year = new Date().getFullYear();
  next();
});

/* --------------------------------------------------------------------------
 * Rutas
 * -------------------------------------------------------------------------- */

app.use("/", routes);

// 404
app.use((req, res) => {
  res.status(404).render("404", {
    pageTitle: "Página no encontrada",
    pageDescription: "La página que buscas no existe o se ha movido.",
    active: ""
  });
});

// 500 (Express 5 captura también los errores de rutas async)
app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).render("500", {
    pageTitle: "Error interno",
    pageDescription: "Algo ha fallado en el servidor.",
    active: ""
  });
});

app.listen(PORT, () => {
  console.log(`F.A.I.L Portfolio escuchando en http://localhost:${PORT}`);
});
