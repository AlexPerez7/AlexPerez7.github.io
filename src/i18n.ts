/**
 * Idiomas del sitio. El español vive en la raíz y el inglés bajo /en/.
 * Cada componente guarda sus propios textos como `{ es: {...}, en: {...} }[lang]`.
 */
export type Lang = 'es' | 'en';

export const langs: Lang[] = ['es', 'en'];

export const getLang = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? 'en' : 'es');

/** Ruta sin el prefijo de idioma: '/en/proyectos/' → '/proyectos/' */
export const stripLang = (path: string) => path.replace(/^\/en(?=\/|$)/, '') || '/';

/** Ruta en el idioma pedido: localize('en', '/proyectos/') → '/en/proyectos/' */
export const localize = (lang: Lang, path: string) =>
  lang === 'es' ? path : `/en${stripLang(path)}`;

/** Parámetros de las rutas [...lang]: undefined genera la versión en la raíz */
export const langPaths = () =>
  langs.map((lang) => ({ params: { lang: lang === 'es' ? undefined : lang } }));
