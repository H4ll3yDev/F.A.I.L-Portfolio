# F.A.I.L Portfolio

Portfolio grupal de F.A.I.L construido con **Node.js + Express + express-handlebars**.

El sitio usa dos plantillas de Start Bootstrap:

- `Main.zip` (Small Business) para la portada `/`.
- `about.zip` (Personal) para la página `/about`.

Los datos de los tres integrantes salen de los currículums reales guardados en `data/cvs.json`.

## Estructura

```
.
├── index.js              # Servidor Express y configuración de Handlebars
├── routes/
│   └── main.js           # Rutas /, /about y /api/integrantes
├── data/
│   ├── cvs.json          # CV de Jarod, Gonzalo y Marcos
│   └── portfolio.js      # Datos generales del sitio + site.members
├── views/
│   ├── layouts/
│   │   ├── main.handlebars    # Layout de la portada (Main.zip)
│   │   └── about.handlebars   # Layout de Nosotros (about.zip)
│   ├── home.handlebars
│   ├── about.handlebars
│   ├── 404.handlebars
│   └── 500.handlebars
└── public/
    ├── css/main.css      # CSS de Small Business + paleta F.A.I.L
    ├── css/about.css     # CSS de Personal
    ├── js/main.js
    ├── js/about.js
    ├── img/              # Arte de F.A.I.L con nombres ASCII
    ├── assets/favicon.ico
    └── cvs/              # PDF de los tres currículums
```

## Cómo funciona

1. `index.js` configura `express-handlebars`, sirve `public/` como estáticos y deja `site` disponible en todas las vistas.
2. `routes/main.js` renderiza:
   - `GET /` → `views/home.handlebars` con el layout `main`.
   - `GET /about` → `views/about.handlebars` con el layout `about`.
   - `GET /api/integrantes` → JSON con los integrantes.
3. Las vistas recorren `site.members` (cargado desde `data/cvs.json`) para generar las tarjetas y los currículums.

## Editar los datos

Todo el contenido personal está en `data/cvs.json`. Cada integrante incluye:

- Datos de contacto y enlaces.
- Perfil, experiencia, formación, idiomas y tecnologías.
- Ruta del PDF en `cvPdf` (los archivos están en `public/cvs/`).

Los textos generales del grupo se editan en `data/portfolio.js`.

## Instalación y uso

Requiere Node.js 18 o superior.

```bash
pnpm install
pnpm dev      # http://localhost:3000 con recarga al guardar
pnpm start    # modo normal
pnpm test     # comprueba sintaxis y valida data/cvs.json
```

## Rutas

| Ruta                 | Descripción                           |
| -------------------- | ------------------------------------- |
| `/`                  | Portada con los tres integrantes      |
| `/about`             | Información del grupo y currículums   |
| `/about#curriculums` | Acceso directo a los CV               |
| `/api/integrantes`   | JSON con los datos de los integrantes |
