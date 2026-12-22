/**
 * Los scripts que van inline viven en `inline/*.js`: así `astro.config.mjs` calcula su hash para la
 * política de contenido (CSP). Los saltos de línea se normalizan porque el navegador calcula el hash
 * sobre el texto con LF.
 */
export const inline = (code: string) => code.replace(/\r\n/g, '\n');
