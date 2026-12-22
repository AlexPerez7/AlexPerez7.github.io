// Genera los PDF del CV en public/cv/ a partir de src/data/. Uso: npm run cv
// Imprime con Edge o Chrome instalado (o el que indique la variable BROWSER_PATH).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { getCv } from '../src/data/cv.ts';
import { getSite } from '../src/data/site.ts';

const browser = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((path) => path && existsSync(path));
if (!browser) throw new Error('No se encontró Edge ni Chrome: define BROWSER_PATH');

const headings = {
  es: ['Perfil profesional', 'Experiencia profesional', 'Competencias técnicas'].concat(
    'Certificaciones y formación complementaria',
    'Formación académica',
    'Idiomas',
    'Español: nativo.',
  ),
  en: ['Professional summary', 'Work experience', 'Technical skills'].concat(
    'Certifications and training',
    'Education',
    'Languages',
    'Spanish: native.',
  ),
};

const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const list = (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;

mkdirSync('public/cv', { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'cv-'));

for (const lang of ['es', 'en']) {
  const site = getSite(lang);
  const cv = getCv(lang);
  const [summary, experience, skills, certifications, education, languages, native] =
    headings[lang];
  const links = site.social.map(({ href }) => href.replace(/^https:\/\/(www\.)?|\/$/g, ''));
  const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8">
<title>CV · ${esc(site.name)}</title>
<style>
  @page { size: A4; margin: 16mm 18mm; }
  body { margin: 0; font: 10pt/1.4 Arial, Helvetica, sans-serif; color: #222; }
  header { text-align: center; }
  header p { margin: 2px 0; }
  h1 { margin: 0 0 4px; font-size: 22pt; color: #1b2a3b; text-transform: uppercase; }
  h2 { margin: 14px 0 6px; border-bottom: 1px solid #6b7785; font-size: 11.5pt; color: #1b2a3b;
       text-transform: uppercase; break-after: avoid; }
  h3 { margin: 8px 0 0; font-size: 10.5pt; break-after: avoid; }
  p { margin: 0 0 4px; }
  ul { margin: 4px 0; padding-left: 16px; }
  li { margin-bottom: 2px; break-inside: avoid; }
</style>
<header>
  <h1>${esc(site.name)}</h1>
  <p><b>${esc(site.title)} | ${esc(site.role)}</b></p>
  <p>PAM · IAM · Identity Security · Security Automation</p>
  <p>${esc(site.location)} | ${esc(site.email)}</p>
  <p>${links.map(esc).join(' | ')}</p>
</header>
<h2>${summary}</h2><p>${esc(cv.summary)}</p>
<h2>${experience}</h2>
${cv.experience
  .map(
    (job) => `<h3>${esc(job.company)} | ${esc(job.role)}</h3>
<p>${esc(job.period)} | ${esc(job.location)}</p>${list(job.highlights)}`,
  )
  .join('')}
<h2>${skills}</h2>
${site.skills.map((s) => `<p><b>${esc(s.group)}:</b> ${esc(s.items.join(', '))}.</p>`).join('')}
<h2>${certifications}</h2>${list(cv.certifications)}
<h2>${education}</h2>
${cv.education.map((e) => `<p>${esc(e.title)} | ${esc(e.school)} | ${esc(e.period)}</p>`).join('')}
<h2>${languages}</h2>
<p>${native} ${cv.languages.map((l) => `${esc(l.name)}: ${esc(l.level.toLowerCase())}.`).join(' ')}</p>
</html>`;

  const source = join(work, `${lang}.html`);
  writeFileSync(source, html);
  const out = resolve(`public/cv/CV_Alex_Perez_Argomedo${lang === 'en' ? '_EN' : ''}.pdf`);
  execFileSync(browser, [
    '--headless=new',
    `--user-data-dir=${join(work, 'profile')}`,
    '--no-pdf-header-footer',
    `--print-to-pdf=${out}`,
    pathToFileURL(source).href,
  ]);
  console.log(out);
}

try {
  rmSync(work, { recursive: true, force: true });
} catch {
  // El navegador puede tardar en soltar su perfil; queda en la carpeta temporal del sistema
}
