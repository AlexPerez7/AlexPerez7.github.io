// @ts-check
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

// Hash de cada script inline (ver src/scripts/inline.ts)
const inlineDir = new URL('./src/scripts/inline/', import.meta.url);
const hashes = readdirSync(inlineDir).map((file) => {
  const code = readFileSync(new URL(file, inlineDir), 'utf8').replace(/\r\n/g, '\n');
  return /** @type {`sha256-${string}`} */ (
    `sha256-${createHash('sha256').update(code).digest('base64')}`
  );
});

// https://astro.build/config
export default defineConfig({
  site: 'https://alexperez7.github.io',
  // Precarga las páginas del menú al pasar el cursor: la navegación se siente instantánea.
  prefetch: true,
  // Sin resaltado de Shiki: usa estilos en línea, incompatibles con la política de contenido
  markdown: { syntaxHighlight: false },
  security: {
    // Política de contenido en una etiqueta <meta> (GitHub Pages no permite cabeceras propias).
    // Astro añade solo los hashes de sus scripts y estilos. No se aplica con `npm run dev`.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { hashes },
      // Permite los atributos style="..." (colores por proyecto y retrasos de las animaciones)
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
});
