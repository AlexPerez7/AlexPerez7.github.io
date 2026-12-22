# Plan de mejoras del portafolio

Documento vivo con las ideas de mejora del sitio. Se lee al empezar cada ronda de trabajo y se
actualiza al terminarla, igual que `CLAUDE.md`.

## Cómo usar este archivo

- **Agregar una idea:** escríbela en [Ideas](#ideas) con una línea que diga qué y por qué. No hace
  falta que esté pulida.
- **Priorizar:** mueve la idea a [Próximas](#próximas) cuando decidamos hacerla.
- **Al terminar:** márcala con `[x]`, muévela a [Hecho](#hecho) con la fecha y el commit.
- **Descartar:** muévela a [Descartadas](#descartadas) con el motivo, para no volver a proponerla.
- Etiquetas: `[necesita a Alex]` cuando falta algo que solo tú puedes dar (contenido, cuentas,
  imágenes); `[autónoma]` cuando se puede hacer sin intervención.

## Reglas del proyecto

- Los cambios se suben directamente a `main` (el despliegue a GitHub Pages es automático).
- Textos en español neutral, sin modismos ni voseo.
- Antes de subir: `npm run build` sin errores y revisión visual en móvil (390 px) y escritorio,
  en modo claro y oscuro.
- Animaciones con respeto a `prefers-reduced-motion`, salvo el hero (tecleo del nombre y rotación
  de roles), que anima siempre por decisión de diseño; áreas táctiles de al menos 44 px.
- Sin dependencias nuevas salvo que aporten algo que no se pueda hacer razonablemente a mano.
- Los datos personales se editan en `src/data/site.ts` y `src/data/cv.ts`; los proyectos en
  `src/content/proyectos/*.md`.

## Próximas

- [ ] Revisar las traducciones al inglés (`src/content/proyectos-en/`, `src/data/site.ts`,
  `src/data/cv.ts` y los textos de cada página). `[necesita a Alex]`
- [ ] Formulario de contacto (Formspree u otro servicio sin backend). `[necesita a Alex]`
  Falta crear la cuenta y pasar el ID del formulario.
- [ ] Sección de notas técnicas sobre PAM / CyberArk, con su propia colección de contenido,
  RSS y etiquetas. `[necesita a Alex]` La estructura es autónoma; los artículos, no.
- [ ] Capturas reales en las portadas del resto de proyectos (PAM Web Console ya tiene).
  `[necesita a Alex]` Las demos públicas no sirven tal cual: Gastify muestra solo el login y
  Shelf Life abre en la bienvenida. Hacen falta capturas con datos o cargar datos de ejemplo
  en las demos.

## Ideas

Investigación con más ideas, priorizadas y con fuentes: [`mejoras.md`](mejoras.md).

- Línea de tiempo visual de certificaciones con fechas y enlaces de verificación (Credly u
  otros). `[necesita a Alex]`
- Estadísticas de GitHub (repos, lenguajes) generadas en el build. `[autónoma]`
- Analítica respetuosa de la privacidad (Plausible, Umami o GoatCounter). `[necesita a Alex]`

- Caso de estudio anonimizado sobre PAM (problema, enfoque y resultado), sin datos de clientes.
  Visto en getcyber.me. `[necesita a Alex]`
- Revisar si conviene sacar el repositorio de OneDrive: `node_modules` se sincroniza y puede
  volver lento el trabajo. `[necesita a Alex]`

- Quedan 4 avisos moderados de `npm audit` (cadena `css-what` → `svgo` → `astro`). La única
  corrección que ofrece `npm` es volver a Astro 5; esperar a que Astro actualice. `[autónoma]`

### Proyectos posibles de ciberseguridad

Ideas inspiradas en las herramientas de getcyber.me, orientadas a PAM e identidad:

- Autoevaluación de madurez PAM: cuestionario en el navegador, sin enviar datos, con puntaje y
  recomendaciones.
- Mapeador de alertas o eventos de acceso privilegiado a técnicas de MITRE ATT&CK.
- Revisor de cabeceras y configuración de seguridad de un sitio web.
- Scripts de PowerShell para auditar cuentas privilegiadas, tareas programadas y recursos
  compartidos en Windows.
- Laboratorio en Docker con una configuración de accesos deliberadamente insegura para practicar.

## Referencias

- [getcyber.me](https://getcyber.me/) (Dan Duran, consultoría de ciberseguridad): para ideas de
  contenido y proyectos. Tiene servicios, casos de estudio anonimizados, artículos y una página
  de [herramientas](https://getcyber.me/tools/) propias de código abierto.
- [amitchauhan.me](https://amitchauhan.me/) y su código
  [BUMBAIYA/portfolio-v2](https://github.com/BUMBAIYA/portfolio-v2): para animaciones y diseño.
  Next.js, Tailwind y Framer Motion; logo animado, temas con variables CSS, capturas distintas
  para modo claro y oscuro y formulario de contacto. El repositorio no tiene archivo de licencia:
  usarlo como inspiración y preguntar al autor antes de copiar código o recursos.

## Hecho

| Fecha      | Mejora                                                                                       | Commit    |
| ---------- | -------------------------------------------------------------------------------------------- | --------- |
| 2026-10-10 | Portafolio inicial con proyectos, animaciones y despliegue a GitHub Pages                    | `79246f8` |
| 2026-10-10 | Experiencia, formación y certificaciones desde LinkedIn                                      | `3c1f685` |
| 2026-10-10 | Mejoras móviles: header fijo, áreas táctiles, safe areas, `theme-color`                      | `639706e` |
| 2026-10-10 | Selector de modo claro/oscuro con revelado circular                                          | `1e5932b` |
| 2026-10-10 | Nombre con efecto de tecleo y resplandor en el hero                                          | `60db935` |
| 2026-10-10 | Roles rotativos, filtros por tecnología, portadas de proyectos, botón copiar email           | `d68e9ce` |
| 2026-10-10 | Roles con fundido cuando se pide reducir movimiento                                          | `c910e90` |
| 2026-10-10 | SEO: Open Graph, datos estructurados, sitemap, robots.txt, 404, saltar al contenido, anterior/siguiente | `8a70dae` |
| 2026-10-10 | Imagen social por proyecto, CV imprimible, llamada a contacto, foto optimizada               | `5e220c2` |
| 2026-10-11 | Proyecto PAM Web Console como primer destacado; AutoPedia deja de ser destacado             | `9481f30` |
| 2026-10-11 | Rediseño de escritorio y UX: proyecto y "Sobre mí" en dos columnas con panel fijo, foto grande en el hero, etiquetas que enlazan a los filtros, filtros deslizables en móvil, indicador "Demo", tecleo del nombre solo en la primera visita, botón "Buscar Ctrl K", búsqueda sin animación, footer alineado | `91d02d2` |
| 2026-10-11 | Portada con captura real de PAM Web Console; README propio; búsqueda con `Ctrl+K` / `/`; Lighthouse 100 en las 4 categorías (orden de encabezados y nombre accesible del logo) | `e60dafb` |
| 2026-10-17 | Verificación de tipos (`astro check`) y workflow que compila antes de desplegar; se limpiaron los diagnósticos previos (tipado del sitemap, `@types/node`, `z.url()`) | `aeba8a5` |
| 2026-10-17 | Avatar propio en los datos estructurados, `twitter:image`, fecha del proyecto con `es-CL` y aviso `<noscript>` para quien navega sin JavaScript | `0d21960` |
| 2026-10-17 | Precarga del menú, aptitudes en la paleta de búsqueda y roles del hero fijos con movimiento reducido | `42e416d` |
| 2026-10-17 | Formato del código con Prettier (`prettier-plugin-astro`, solo `src/**`) y `format:check` en el workflow de despliegue | `1dda2bc` |
| 2026-10-17 | Datos estructurados `SoftwareSourceCode` por proyecto, búsqueda accesible en móvil y repaso de Lighthouse (100 en las 4 categorías en inicio, listado, proyecto y "Sobre mí") | `f7cbf79` |
| 2026-10-17 | Segunda ronda: `BreadcrumbList` y `keywords` por proyecto, `og:image:alt` específico, índice de secciones en el panel de escritorio, botón Compartir (hoja nativa o copiar enlace) y mantenimiento con Dependabot y `.editorconfig` | `453dc61` |
| 2026-10-17 | Pulido de diseño: capturas reales como "ventana" sobre el degradado y atenuadas en modo oscuro, foco visible unificado, índice del proyecto con la sección activa al hacer scroll, botón "volver arriba" y `decoding="async"` en portadas y foto | `2d70bb9` |
| 2026-10-17 | El tecleo del nombre y la rotación de roles del hero se muestran también con `prefers-reduced-motion` (excepción de diseño; el resto del sitio sigue respetándolo) | `f1e88eb` |
| 2026-10-17 | Paginador de proyectos centrado; cuando hay un solo enlace ocupa todo el ancho | `cd68364` |
| 2026-10-17 | Retirados los proyectos AutoPedia, Registro de horas en Odoo, AlexBeats y Pandas-AI (quedan 5) | `270b12f` |
| 2026-10-17 | Agregado NexScreen (segundo monitor para Windows desde una tablet Android) como destacado; Gastify deja de serlo | `2830d76` |
| 2026-10-17 | README reescrito: título y descripción, badge de despliegue, stack, estructura de `src/`, tabla de edición y despliegue; se corrigió la nota de accesibilidad (excepción del hero) | `3eaa431` |
| 2026-12-22 | Dependencias actualizadas (Astro 7.5, Vite 8.4, satori 0.67): `npm audit` baja de 11 a 4 avisos moderados | `0d62bc2` |
| 2026-12-22 | Animaciones inspiradas en amitchauhan.me (sin librerías): foco de luz en las tarjetas, avance de lectura, ola del logo, resplandor del hero en movimiento, línea de tiempo que se dibuja y aptitudes en cascada | `c3fbbd6` |
| 2026-12-22 | Versión en inglés bajo `/en/` (páginas, proyectos, CV imprimible, imágenes sociales, sitemap y `hreflang`) y arreglo del índice de secciones, que no marcaba la sección activa (`rootMargin` en `rem`) | `661f34c` |
| 2026-12-22 | Contenido actualizado según el CV, PDF descargable en español e inglés (`npm run cv`, sin teléfono) y retirada de Stack Overflow | `ca53262` |
| 2026-12-22 | Aptitudes resumidas en la portada (completas en «Sobre mí»), CSP, `security.txt`, íconos con monograma, manifiesto, `x-default` e imagen social en inglés | ver historial |

## Descartadas

- Terminal interactiva (2026-12-22): se hizo y se quitó el mismo día; no aportaba nada que no
  estuviera ya en las páginas o en el buscador.
- Publicar trabajo interno de empleadores (2026-12-22): queda fuera del sitio y del PDF.
- Feed RSS de proyectos (2026-10-17): se añadió y se retiró el mismo día. Aporta poco en un
  portafolio y añadía un enlace que no encaja con el resto. Se puede recuperar cuando haya
  notas técnicas o un blog, que es donde el RSS sí tiene sentido.
