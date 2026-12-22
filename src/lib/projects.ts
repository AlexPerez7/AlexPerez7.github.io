import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export interface Project {
  id: string;
  data: CollectionEntry<'proyectos'>['data'];
  /** Entrada cuyo Markdown se muestra en este idioma */
  entry: CollectionEntry<'proyectos'> | CollectionEntry<'proyectosEn'>;
}

const tagsEn: Record<string, string> = { IA: 'AI' };

/**
 * Proyectos del más reciente al más antiguo. En inglés toma el título, la descripción y el
 * texto de `content/proyectos-en/<id>.md`; el resto de los datos sale del original.
 */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const originals = (await getCollection('proyectos')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  if (lang === 'es') return originals.map((p) => ({ id: p.id, data: p.data, entry: p }));

  const translations = new Map((await getCollection('proyectosEn')).map((p) => [p.id, p]));
  return originals.map((p) => {
    const entry = translations.get(p.id);
    if (!entry) throw new Error(`Falta la traducción: src/content/proyectos-en/${p.id}.md`);
    const tags = p.data.tags.map((tag) => tagsEn[tag] ?? tag);
    return { id: p.id, data: { ...p.data, ...entry.data, tags }, entry };
  });
}
