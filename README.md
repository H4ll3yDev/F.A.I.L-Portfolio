# F.A.I.L Portfolio

Portfolio grupal del colectivo **F.A.I.L**, construido con **Node.js + Express + Handlebars** siguiendo el material de *Node_Express_SitiosWeb.pdf*: layouts, vistas, partials, contenido estático, datos dinámicos y una API externa.

## Arrancar el proyecto

Requisitos: **Node.js 18 o superior** y **pnpm**.

```bash
pnpm install
pnpm dev
```

Abre <http://localhost:3000>.

Scripts disponibles:

| Script | Qué hace |
| --- | --- |
| `pnpm dev` | Arranca el servidor con recarga automática (`node --watch`). |
| `pnpm start` | Arranca el servidor en modo normal. |
| `pnpm test` | Comprueba la sintaxis de los JavaScript y valida `data/cvs.json`. |

## Estructura

```txt
.
├── index.js                  # Servidor Express + configuración de Handlebars
├── data/
│   ├── cvs.json              # Currículums e integrantes (fuente de site.members)
│   └── portfolio.js          # Resto de datos: proyectos, textos, imágenes...
├── routes/
│   └── main.js               # Rutas web, formulario y API JSON
├── services/
│   ├── github.js             # API de GitHub con caché y fallback
│   └── messages.js           # Guardado de mensajes del formulario
├── views/
│   ├── layouts/
│   │   └── main.handlebars   # Estructura común de todas las páginas
│   ├── partials/             # Header, footer, tarjetas, CTA...
│   ├── home.handlebars
│   ├── integrantes.handlebars
│   ├── proyectos.handlebars
│   ├── contacto.handlebars
│   ├── 404.handlebars
│   └── 500.handlebars
└── public/
    ├── F.A.I.L/                # Arte original del colectivo
    │   └── optimized/          # Versiones ligeras usadas por la web
    ├── cvs/                    # PDF originales descargables de cada integrante
    ├── css/styles.css
    ├── js/main.js
    └── favicon.svg
```

## Cómo se aplica el PDF, paso a paso

1. **Proyecto y dependencias.** Se parte del proyecto existente y se instalan `express` y `express-handlebars`.
2. **Configuración del motor.** En `index.js` se registra `exphbs.engine()`, se establece `handlebars` como motor de vistas y se define la carpeta `views`.
3. **Layout principal.** `views/layouts/main.handlebars` contiene el `<head>`, la cabecera, el footer, los enlaces a CSS/JS y el marcador `{{{body}}}` donde se inyecta cada página. Al cambiar el layout, cambian todas las páginas a la vez.
4. **Vistas.** Cada página vive en `views/*.handlebars` y solo contiene su contenido: home, integrantes, proyectos, contacto y errores.
5. **Partials.** Header, footer, tarjetas de proyecto, tarjetas de integrante, cabecera de página y CTA se reutilizan con `{{> partial }}` para no repetir HTML.
6. **Contenido estático.** `public/` se sirve con `express.static()`, por lo que CSS, JavaScript, el favicon y las imágenes de `F.A.I.L/optimized/` funcionan en todas las rutas.
7. **Rutas.** `routes/main.js` agrupa las rutas y se monta desde `index.js` con `app.use("/", routes)`, igual que el ejemplo de `routes/misitio.js` del PDF.
8. **Datos dinámicos.** `data/portfolio.js` centraliza el contenido. Las rutas pasan esos datos a `res.render()` y las vistas los recorren con `{{#each}}` y los condicionan con `{{#if}}` / `{{#unless}}`.
9. **API externa.** `services/github.js` consulta la API de GitHub con `fetch` (en lugar del antiguo `request`, que está deprecado). La respuesta se procesa en el servidor y se pinta con Handlebars. Si GitHub falla o tarda, la página sigue funcionando con los proyectos locales.
10. **Caché.** En producción (`NODE_ENV=production`) se activa `app.enable("view cache")` y se añade caché a los estáticos. En desarrollo se mantiene desactivada para ver los cambios al recargar.
11. **Formulario.** `POST /contacto` valida los campos en el servidor y guarda los mensajes en `data/messages.json`, un fichero ignorado por git. No se necesita base de datos para la demo.

## Editar el contenido

Casi todo el contenido está en **`data/portfolio.js`**:

- Textos del sitio, email, ubicación y redes.
- Proyectos: título, categoría, año, descripción, etiquetas y URL.
- Servicios, valores y estadísticas.
- Imágenes: rutas, textos alternativos y dimensiones en `site.images`.

Los integrantes y sus currículums viven en **`data/cvs.json`**. `data/portfolio.js` lo carga y expone sus datos como `site.members`, así que la home, las tarjetas de equipo y el acordeón de CV de `/integrantes` se actualizan a la vez.

Cada entrada de `members` incluye:

- Identidad: `slug`, `name`, `fullName`, `role`, `initials`, `tone`, `bio`, `location`.
- Contacto: `email`, `phone`, `phoneHref`, `availability` y `links`.
- Currículum: `profile`, `experience`, `education`, `skillGroups`, `languages`, `projects` y `additional`.
- Descarga: `cvPdf` apunta al PDF correspondiente en `public/cvs/`.

Al añadir o cambiar un CV:

1. Copia el PDF a `public/cvs/` con un nombre ASCII (por ejemplo, `nombre-apellido.pdf`).
2. Actualiza o añade el objeto del integrante en `data/cvs.json`.
3. Ajusta `cvPdf` a `/cvs/nombre-apellido.pdf`.
4. Ejecuta `pnpm test` para validar el JSON.

> `slug` también define el ancla del currículum (`#cv-<slug>`), que abre su `<details>` automáticamente al llegar desde la tarjeta del integrante.

## Identidad visual

El arte original está en `public/F.A.I.L/`. Para que la web cargue rápido se generaron copias redimensionadas y comprimidas en `public/F.A.I.L/optimized/`, que son las que usa el sitio:

- `logo-neon.png` y `logo-main.jpg`: logotipo principal.
- `robot-neon.png`, `mascot-chibi.png` y `mascot-pilot.png`: mascota del colectivo.
- `character-sheet.jpg` y `pose-sheet.jpg`: láminas de personaje.
- `logo-alt.jpg` y `logo-fail.jpg`: variantes usadas en las páginas de error.

Las rutas y los textos alternativos se editan en `site.images` (`data/portfolio.js`). La paleta azul, magenta y morada se controla con las variables `--accent`, `--accent-2`, `--accent-3` y `--gradient` al principio de `public/css/styles.css`.

## API y formulario

- `GET /api/proyectos` devuelve los proyectos en JSON.
- `GET /api/estado` devuelve un pequeño estado del servidor.
- El formulario de contacto guarda los mensajes en `data/messages.json` (ignorado por git).
- La sección de GitHub usa el usuario definido en `githubUser` dentro de `data/portfolio.js`. Los resultados se cachean 10 minutos para no agotar el límite de la API.

## Producción

```bash
NODE_ENV=production pnpm start
```

En Windows PowerShell:

```powershell
$env:NODE_ENV="production"; pnpm start
```

Con `NODE_ENV=production` se activa la caché de vistas y la de los ficheros estáticos.
