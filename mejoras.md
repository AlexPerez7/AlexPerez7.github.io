# Mejoras posibles para el portafolio

Investigación del 2026-12-22: repositorios de portafolios en GitHub, portafolios en línea, guías de
portafolios de ciberseguridad y una revisión del sitio actual. Es un banco de ideas: cuando se decida
hacer una, se mueve a «Próximas» en `plan.md`.

**Cómo leerlo**

- **Impacto:** cuánto ayuda a que alguien te contrate, te contacte o recuerde el sitio.
- **Esfuerzo:** bajo, medio o alto.
- `[autónoma]` se puede hacer sin ti; `[necesita a Alex]` requiere tu contenido, una cuenta o una
  decisión.
- **Origen:** dónde se vio. «Propia» es una idea mía a partir de la revisión del sitio.

## Por dónde empezar

| #   | Mejora                                                     | Impacto | Esfuerzo | Quién              |
| --- | ---------------------------------------------------------- | ------- | -------- | ------------------ |
| 1   | Recortar las aptitudes de la portada (A1)                  | Alto    | Bajo     | `[autónoma]`       |
| 2   | Confirmar permisos de publicación (B1)                     | Alto    | Bajo     | `[necesita a Alex]` |
| 3   | Capturas y decisiones técnicas en cada proyecto (A2, A3)   | Alto    | Medio    | `[necesita a Alex]` |
| 4   | Certificaciones con enlace de verificación (A4)            | Alto    | Bajo     | `[necesita a Alex]` |
| 5   | Política de seguridad de contenido y `security.txt` (B2, B3) | Medio | Medio    | `[autónoma]`       |
| 6   | Primer laboratorio o artículo de PAM (B4)                  | Alto    | Alto     | `[necesita a Alex]` |

El sitio ya está bien en diseño, velocidad y navegación. Lo que más falta es **evidencia**: ningún
proyecto tiene imágenes en el texto y casi ninguno explica por qué se tomó cada decisión.

## A. Contenido

### A1. Recortar las aptitudes de la portada

Al pasar el CV al sitio, la portada quedó con unas 50 etiquetas. Una guía recomienda mostrar cuatro o
cinco tecnologías principales, no treinta. Propuesta: en la portada, 5 o 6 por grupo con lo que mejor
te representa; la lista completa queda en «Sobre mí» y en el PDF.

- Impacto alto, esfuerzo bajo, `[autónoma]`. Origen: [dev.to][devto].

### A2. Estructura fija de caso de estudio por proyecto

Problema → restricciones → decisiones y alternativas descartadas → resultado → qué haría distinto. Las
guías coinciden en que lo valioso es mostrar una decisión, un costo asumido o una lección, no la lista
de herramientas. Hoy ListiApp tiene unas 80 palabras; Gastify e idiradocs-mcp, menos de 150.

- Impacto alto, esfuerzo medio, `[necesita a Alex]`. Origen: [dev.to][devto], [TryHackMe][thm].

### A3. Imágenes y video corto dentro de los proyectos

Ninguno de los seis proyectos tiene imágenes en su texto, y solo PAM Web Console tiene captura de
portada. NexScreen es el que más ganaría: un video de 10 segundos arrastrando una ventana a la tablet
explica más que 500 palabras. Conviene video `mp4` o `webm` silenciado, no GIF, y versión clara y
oscura cuando la app lo permita.

- Impacto alto, esfuerzo medio, `[necesita a Alex]`. Origen: [brittanychiang.com][bc], [enscribe.dev][ens].

### A4. Certificaciones con verificación

Mostrar emisor, fecha y enlace para verificar cada una (Credly o el emisor), y separar las
certificaciones de los cursos: hoy BeyondTrust y NetWitness, que son capacitación, comparten lista con
las certificaciones.

- Impacto alto, esfuerzo bajo, `[necesita a Alex]`: faltan los enlaces. Origen: [TryHackMe][thm],
  [adityabhatt3010][ab].

### A5. Resultados medibles en la experiencia

Convertir viñetas como «Desarrollo de herramientas internas» en algo con efecto: «reduje el reporte
semanal de X a Y». Solo con cifras reales y que la empresa permita publicar.

- Impacto alto, esfuerzo medio, `[necesita a Alex]`. Origen: [nareshkhatri.dev][nk].

### A6. Tecnologías por trabajo

Una fila de etiquetas bajo cada puesto (CyberArk, Python, PowerShell…), enlazada a los filtros.

- Impacto medio, esfuerzo bajo, `[autónoma]`. Origen: [brittanychiang.com][bc].

### A7. Primera frase más directa

La portada podría decir en una línea qué haces y para quién, por ejemplo: «Implemento y automatizo
CyberArk para que las empresas controlen sus accesos privilegiados». El texto actual mezcla seguridad
y desarrollo web en la misma frase.

- Impacto medio, esfuerzo bajo, `[necesita a Alex]`: es tu voz. Origen: [dev.to][devto].

### A8. Bloque «Ahora»

Dos o tres líneas con lo que estudias o construyes y la fecha de actualización. Muestra que el sitio
está vivo, pero solo si se mantiene: desactualizado juega en contra.

- Impacto bajo, esfuerzo bajo, `[necesita a Alex]`. Origen: [cretu.dev][cretu].

### A9. Preguntas frecuentes

Modalidad, disponibilidad, tipo de proyectos e idiomas de trabajo. Ahorra el primer correo a quien
recluta.

- Impacto medio, esfuerzo bajo, `[necesita a Alex]`. Origen: [lawaloyinlola.com][lawal].

## B. Ciberseguridad

### B1. Confirmar permisos de publicación

Las guías son claras: nada de trabajo de un empleador o cliente sin permiso por escrito, aunque esté
anonimizado. Conviene repasar los textos de los proyectos, las capturas y los repositorios enlazados,
sobre todo las frases que mencionan uso en empresas.

- Impacto alto, esfuerzo bajo, `[necesita a Alex]`. Origen: [NHIMG][nhimg], [BankInfoSecurity][bis].

### B2. Política de seguridad de contenido (CSP)

Que el sitio de un consultor de seguridad tenga CSP es un detalle que sus colegas revisan. GitHub
Pages no permite cabeceras propias, pero Astro genera la etiqueta `<meta>` con `security.csp`
(estable desde la versión 6; el sitio usa la 7).

- Hay que resolver tres scripts `is:inline` y los atributos `style` del HTML (unos 76 en la portada).
- Por etiqueta no funcionan `frame-ancestors` ni los reportes: no protege contra incrustar el sitio
  en un marco.
- Solo se prueba con `build` y `preview`, no con `dev`.
- Impacto medio, esfuerzo medio, `[autónoma]`. Origen: documentación de Astro y
  [discusión en GitHub][ghcsp].

### B3. `security.txt`

Un archivo en `/.well-known/security.txt` con los campos obligatorios `Contact` y `Expires`
(RFC 9116). Hay que renovar la fecha de vencimiento; se puede generar en cada compilación.

- Impacto medio, esfuerzo bajo, `[autónoma]`. Origen: [securitytxt.org][sectxt].

### B4. Sección «Laboratorios»

Colección propia, separada de los proyectos, con una plantilla: resumen, alcance y autorización,
enfoque, evidencia, visión defensiva con técnicas de MITRE ATT&CK y lecciones. Siempre en entornos
propios y con datos sintéticos. Bastan dos o tres buenos. Temas que encajan contigo:

- Diseño de niveles de acceso privilegiado (tiering) en un Active Directory de laboratorio.
- Script que encuentra cuentas de servicio abandonadas en un dominio de prueba.
- Acceso condicional y MFA en un entorno de prueba de Entra ID.
- Detección de un inicio de sesión privilegiado sospechoso a partir de eventos de Windows.
- Rotación de credenciales: qué se rompe y cómo se detecta antes.

- Impacto alto, esfuerzo alto, `[necesita a Alex]`. Origen: [lawaloyinlola.com][lawal],
  [NHIMG][nhimg]; los dos últimos temas son propios.

### B5. Diagramas de arquitectura

Un diagrama en PAM Web Console (navegador → API → tenants, con aprobación y auditoría) y otro en
NexScreen (captura → codificación → tablet). En SVG con las variables de color del sitio para que
sigan el tema.

- Impacto alto, esfuerzo medio, `[autónoma]`, con tu revisión. Origen: [enscribe.dev][ens].

### B6. Página «Cómo está hecho este sitio»

Decisiones, rendimiento, accesibilidad y medidas de seguridad (CSP, dependencias revisadas, cero
rastreadores). Convierte el propio sitio en un caso de estudio.

- Impacto medio, esfuerzo bajo, `[autónoma]`. Origen: propia, a partir del README de
  [enscribe.dev][ens].

### B7. Revisión de seguridad en el flujo de despliegue

Añadir `npm audit` (que avise sin bloquear), búsqueda de secretos con gitleaks y las acciones de
GitHub fijadas por hash. Después, mencionarlo en B6.

- Impacto medio, esfuerzo bajo, `[autónoma]`. Origen: propia; la búsqueda de secretos en todo el
  historial la recomienda [NHIMG][nhimg].

## C. Funcionalidades

### C1. Terminal interactiva

El sitio ya usa `~$` como motivo visual. Una terminal opcional con `help`, `whoami`, `ls proyectos`,
`cat cv`, `theme` y autocompletado sería la función más recordable y encaja con seguridad. Debe ser un
extra, abierta desde la paleta de búsqueda, no la forma principal de navegar.

- Impacto medio, esfuerzo medio, `[autónoma]`. Origen: [satnaing/terminal-portfolio][term] (830 ★).

### C2. Actividad de GitHub generada al compilar

Lenguajes, última actualización de cada proyecto y calendario de contribuciones, dibujados en SVG sin
servicios externos y refrescados por una tarea semanal. Omitir las estrellas: hoy están en cero.

- Impacto medio, esfuerzo medio, `[autónoma]`. Ya estaba en `plan.md`. Origen: [cretu.dev][cretu],
  [gitprofile][gp].

### C3. Formulario de contacto

Ya está en `plan.md`. Dato nuevo: el plan gratuito de Formspree permite 50 envíos al mes y se presenta
como plan de pruebas; suficiente para un portafolio. El correo debe seguir visible junto al formulario.

- Impacto medio, esfuerzo bajo, `[necesita a Alex]`. Origen: [Formspree][fs].

### C4. Agendar una llamada

Un enlace a Cal.com o similar junto al correo, sin incrustar nada para no sumar scripts externos.

- Impacto medio, esfuerzo bajo, `[necesita a Alex]`. Origen: propia.

### C5. Analítica sin cookies

GoatCounter tiene versión alojada gratuita para uso razonable, no usa cookies y su script pesa unos
3,5 KB. Serviría para saber si se descarga el CV y qué proyectos se leen. Si se activa la CSP, hay que
permitir su dominio.

- Impacto medio, esfuerzo bajo, `[necesita a Alex]`. Origen: [GoatCounter][goat].

### C6. Página `/links`

Una página mínima con CV, LinkedIn, GitHub y correo, más un código QR para eventos o tarjetas.

- Impacto bajo, esfuerzo bajo, `[autónoma]`. Origen: [freedexplore.com][fe].

### C7. Proyectos relacionados

Al final de cada proyecto, dos que compartan tecnologías, además del anterior y siguiente.

- Impacto bajo, esfuerzo bajo, `[autónoma]`. Origen: propia.

### C8. Aviso de idioma

Si el navegador está en inglés y se abre la versión en español, un aviso discreto «View in English»
que se pueda cerrar. Sin redirección automática.

- Impacto medio, esfuerzo bajo, `[autónoma]`. Origen: propia.

### C9. Mejoras de lectura para artículos

Cuando exista B4: resaltado de código con botón de copiar, notas destacadas, enlaces en cada título,
tiempo de lectura, RSS y publicación cruzada en dev.to con enlace canónico a tu sitio.

- Impacto medio, esfuerzo medio, `[autónoma]`. El resaltado de Shiki no es compatible con la CSP de
  Astro; habría que usar Prism. Origen: [astro-erudite][erudite], [astro-paper][paper],
  [lawalPortfolio][lawalrepo].

## D. Diseño y animación

### D1. Tipografía propia

El sitio usa la fuente del sistema, así que se ve distinto en cada equipo. Inter y JetBrains Mono ya
están instaladas para las imágenes sociales; Astro puede servirlas desde el propio sitio con su opción
`fonts`. A cambio suma peso, por lo que conviene limitarlo a títulos y monoespaciada.

- Impacto medio, esfuerzo bajo, `[autónoma]`. Origen: documentación de Astro, [enscribe.dev][ens].

### D2. Proyecto principal en grande

En la portada, PAM Web Console a todo el ancho con su captura y tres datos clave, y el resto en
tarjetas. Hoy los tres destacados pesan lo mismo.

- Impacto alto, esfuerzo medio, `[autónoma]`. Origen: propia.

### D3. Portadas animadas al pasar el cursor

Si existen los videos de A3, reproducirlos en silencio sobre la tarjeta. En móvil y con movimiento
reducido queda la imagen fija.

- Impacto medio, esfuerzo medio, depende de A3. Origen: propia.

### D4. Fondo del hero con sentido

En vez de solo un resplandor, una red de nodos muy tenue (identidades y accesos) en CSS o canvas
ligero, que reaccione un poco al cursor.

- Impacto medio, esfuerzo medio, `[autónoma]`. Origen: propia; el fondo de partículas de
  [3d-portfolio][nkrepo] es la referencia, sin su peso.

### D5. Sorpresas discretas

Un mensaje en la consola del navegador para quien la abra, y algún comando oculto en la terminal.

- Impacto bajo, esfuerzo bajo, `[autónoma]`. Origen: [3d-portfolio][nkrepo], [cretu.dev][cretu].

### D6. Página 404 con interacción

Ya simula una terminal: podría aceptar comandos reutilizando C1.

- Impacto bajo, esfuerzo bajo después de C1, `[autónoma]`. Origen: propia.

## E. Técnica, SEO y repositorios

Detectado al revisar el sitio compilado:

- [ ] Falta `apple-touch-icon` y manifiesto web: al guardarlo en el teléfono no hay ícono propio.
      `[autónoma]`
- [ ] Falta `hreflang="x-default"` y `og:locale:alternate` en la versión bilingüe. `[autónoma]`
- [ ] Falta `rel="me"` en los enlaces a tus perfiles. `[autónoma]`
- [ ] La imagen social por defecto (`og.png`) está solo en español. `[autónoma]`
- [ ] El repositorio no tiene archivo de licencia. Conviene separar código (MIT, por ejemplo) y
      contenido personal, con derechos reservados. `[necesita a Alex]`
- [ ] Gastify, ListiApp, Shelf Life e idiradocs-mcp no tienen licencia ni temas (*topics*) en GitHub.
      Los temas ayudan a que aparezcan en búsquedas. `[necesita a Alex]`
- [ ] Pruebas automáticas: enlaces rotos, errores de consola y desborde a 320 px. Ya encontraron
      cuatro fallos reales en esta ronda, así que vale dejarlas en el flujo de despliegue. `[autónoma]`
- [ ] Dominio propio (por ejemplo, `alexperez.dev`): se ve más profesional en un CV y permite, pasando
      por Cloudflare, las cabeceras de seguridad que GitHub Pages no deja configurar.
      `[necesita a Alex]` Tiene costo anual.

## F. Vistas y no recomendadas

- **Teclado o escena 3D** (nareshkhatri.dev): llamativo, pero pesado y ajeno a tu perfil.
- **Cursores y chat en vivo entre visitantes:** exigen servidor y moderación.
- **Música, estado de Discord o Spotify:** no aportan a un perfil de consultoría.
- **Barras de porcentaje en aptitudes:** «Python 85 %» no significa nada verificable.
- **Contadores como «12 proyectos entregados»:** con pocos proyectos restan más de lo que suman.
- **Estética «hacker» verde sobre negro:** muy repetida en portafolios de seguridad; el diseño actual
  se distingue mejor.
- **Aviso de cookies:** innecesario mientras no se usen cookies.

## Límites de esta investigación

- Los portafolios se leyeron como texto y código, no se vieron en movimiento. Las ideas de animación
  salen de lo que describen sus README o son propias.
- Las guías de contratación son sobre todo artículos de opinión, varios de empresas que venden cursos
  o herramientas. NHIMG declara que su guía está generada con IA. Sirven como orientación, no como
  datos.
- Impacto y esfuerzo son estimaciones mías.
- enscribe.dev no permite reutilizar su código: solo como inspiración. En el resto, revisar la
  licencia antes de copiar algo.

## Fuentes

Portafolios y plantillas: [brittanychiang.com][bc] · [enscribe.dev][ens] · [cretu.dev][cretu] ·
[nareshkhatri.dev][nk] ([código][nkrepo]) · [lawaloyinlola.com][lawal] ([código][lawalrepo]) ·
[adityabhatt3010][ab] · [freedexplore.com][fe] · [terminal-portfolio][term] · [gitprofile][gp] ·
[astro-erudite][erudite] · [astro-paper][paper]

Para seguir explorando: [Evavic44/portfolio-ideas](https://github.com/Evavic44/portfolio-ideas), una
colección con cientos de portafolios (6,4 mil ★).

Guías y documentación: [TryHackMe][thm] · [NHIMG][nhimg] · [BankInfoSecurity][bis] · [dev.to][devto] ·
[securitytxt.org][sectxt] · [CSP en GitHub Pages][ghcsp] · [GoatCounter][goat] · [Formspree][fs] ·
[Fuentes en Astro](https://docs.astro.build/en/guides/fonts/) ·
[Configuración de Astro](https://docs.astro.build/en/reference/configuration-reference/)

[bc]: https://brittanychiang.com/
[ens]: https://enscribe.dev/
[cretu]: https://cretu.dev/
[nk]: https://nareshkhatri.dev/
[nkrepo]: https://github.com/Naresh-Khatri/3d-portfolio
[lawal]: https://lawaloyinlola.com/
[lawalrepo]: https://github.com/lawalOyinlola/lawalPortfolio
[ab]: https://adityabhatt3010.github.io/
[fe]: https://www.freedexplore.com/
[term]: https://github.com/satnaing/terminal-portfolio
[gp]: https://github.com/arifszn/gitprofile
[erudite]: https://github.com/jktrn/astro-erudite
[paper]: https://github.com/satnaing/astro-paper
[thm]: https://tryhackme.com/resources/blog/how-to-build-a-cyber-security-portfolio-that-gets-you-hired-in-2027
[nhimg]: https://nhimg.org/cyber-security-portfolio-guide
[bis]: https://www.bankinfosecurity.com/blogs/building-security-portfolio-even-when-youre-blue-teamer-p-3880
[devto]: https://dev.to/zansuken/most-developer-portfolios-get-rejected-in-7-seconds-heres-what-i-learned-fixing-mine-280p
[sectxt]: https://securitytxt.org/
[ghcsp]: https://github.com/orgs/community/discussions/54257
[goat]: https://www.goatcounter.com/
[fs]: https://formspree.io/plans
