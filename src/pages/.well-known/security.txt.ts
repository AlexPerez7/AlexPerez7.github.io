import type { APIRoute } from 'astro';
import { site as me } from '../../data/site';

// Contacto para avisar de un problema de seguridad (RFC 9116). La fecha de vencimiento se renueva
// en cada despliegue: si pasan más de 11 meses sin publicar, hay que volver a desplegar.
export const GET: APIRoute = ({ site }) => {
  const expires = new Date(Date.now() + 335 * 24 * 60 * 60 * 1000);
  const body = [
    `Contact: mailto:${me.email}`,
    `Expires: ${expires.toISOString().slice(0, 10)}T00:00:00.000Z`,
    'Preferred-Languages: es, en',
    `Canonical: ${new URL('/.well-known/security.txt', site).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
