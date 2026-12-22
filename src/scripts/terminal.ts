/**
 * Comandos de la terminal (ver components/Terminal.astro). La salida se escribe siempre como texto
 * (`textContent`), nunca como HTML: lo que escribe el visitante no se interpreta.
 */
export {}; // módulo: sin esto, `screen` y `history` chocan con las globales

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string;
  url: string;
  repo?: string;
  demo?: string;
}

interface Data {
  welcome: string;
  help: [string, string][];
  notFound: string;
  noTarget: string;
  usage: string;
  catUsage: string;
  openUsage: string;
  downloading: string;
  themeDone: string;
  sudo: string;
  whoami: string[];
  email: string;
  cv: string;
  otherLang: string;
  skills: string[];
  sections: Record<string, string>;
  links: Record<string, string>;
  projects: Project[];
}

const dialog = document.querySelector<HTMLDialogElement>('.terminal')!;
const data: Data = JSON.parse(dialog.dataset.terminal!);
const screen = dialog.querySelector<HTMLElement>('.screen')!;
const output = dialog.querySelector<HTMLElement>('.output')!;
const form = dialog.querySelector('form')!;
const input = dialog.querySelector('input')!;

const history: string[] = [];
let cursor = 0;

function print(text: string, type = '', href = '') {
  const line = document.createElement('p');
  if (type) line.className = type;
  if (href) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = text;
    if (/^https?:/.test(href)) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
    line.append(link);
  } else {
    line.textContent = text;
  }
  output.append(line);
}

// Acepta los nombres en ambos idiomas y sin importar mayúsculas
const find = (name: string) => data.projects.find((p) => p.id.toLowerCase() === name);
const aliases: Record<string, string> = {
  projects: 'proyectos',
  proyectos: 'projects',
  home: 'inicio',
  inicio: 'home',
  about: 'sobre-mi',
  'sobre-mi': 'about',
};
const section = (name: string) => data.sections[name] ?? data.sections[aliases[name]];

const commands: Record<string, (arg: string) => void> = {
  help() {
    const width = Math.max(...data.help.map(([name]) => name.length));
    for (const [name, text] of data.help) print(`${name.padEnd(width)}  ${text}`);
  },
  whoami() {
    for (const line of data.whoami) print(line);
  },
  ls(arg) {
    const name = arg.replace(/\/$/, '');
    if (!name) print(Object.keys(data.sections).join('  '));
    else if (name === 'proyectos' || name === 'projects') {
      for (const p of data.projects) print(p.id, '', p.url);
    } else print(`ls: ${arg}: ${data.noTarget}`, 'error');
  },
  cat(arg) {
    if (arg === 'cv') return commands.cv('');
    const project = find(arg.replace(/^(proyectos|projects)\//, ''));
    if (!project) {
      print(arg ? `cat: ${arg}: ${data.noTarget}` : `${data.usage} ${data.catUsage}`, 'error');
      return;
    }
    print(project.title);
    print(project.description);
    print(project.tags, 'dim');
    print(project.url, '', project.url);
    if (project.repo) print(project.repo, '', project.repo);
    if (project.demo) print(project.demo, '', project.demo);
  },
  open(arg) {
    const name = arg.replace(/\/$/, '');
    if (data.links[name]) {
      window.open(data.links[name], '_blank', 'noopener');
      return;
    }
    const url = find(name)?.url ?? section(name);
    if (url) location.href = url;
    else print(arg ? `open: ${arg}: ${data.noTarget}` : `${data.usage} ${data.openUsage}`, 'error');
  },
  cd(arg) {
    if (!arg || arg === '~' || arg === '..') location.href = Object.values(data.sections)[0];
    else commands.open(arg);
  },
  skills() {
    for (const line of data.skills) print(line);
  },
  cv() {
    print(data.downloading);
    const link = document.createElement('a');
    link.href = data.cv;
    link.download = '';
    link.click();
  },
  contact() {
    print(data.email, '', `mailto:${data.email}`);
    for (const url of Object.values(data.links)) print(url, '', url);
  },
  theme() {
    document.querySelector<HTMLButtonElement>('.theme-toggle')?.click();
    print(data.themeDone);
  },
  lang() {
    location.href = data.otherLang;
  },
  history() {
    history.forEach((line, i) => print(`${i + 1}  ${line}`));
  },
  clear() {
    output.replaceChildren();
  },
  exit() {
    dialog.close();
  },
  pwd() {
    print(location.pathname);
  },
  echo(arg) {
    print(arg);
  },
  sudo() {
    print(data.sudo, 'error');
  },
};

function run(raw: string) {
  const line = raw.trim();
  if (!line) return;
  history.push(line);
  cursor = history.length;
  print(`~$ ${line}`, 'cmd');
  const [name, ...rest] = line.split(/\s+/);
  const command = name.toLowerCase();
  // hasOwn: que "constructor" o "toString" no cuenten como comandos
  if (Object.hasOwn(commands, command)) {
    const arg = rest.join(' ');
    commands[command](command === 'echo' ? arg : arg.toLowerCase());
  } else print(`${name}: ${data.notFound}`, 'error');
}

/** Completa el comando o su argumento; con varias opciones, las muestra */
function complete() {
  const parts = input.value.split(/\s+/);
  const last = parts[parts.length - 1].toLowerCase();
  const sections = Object.keys(data.sections);
  const ids = data.projects.map((p) => p.id);
  const byCommand: Record<string, string[]> = {
    cat: [...ids, 'cv'],
    open: [...ids, ...sections, ...Object.keys(data.links)],
    cd: sections,
    ls: sections.filter((s) => s === 'proyectos' || s === 'projects'),
  };
  const options = parts.length === 1 ? Object.keys(commands) : (byCommand[parts[0]] ?? []);
  const matches = options.filter((o) => o.toLowerCase().startsWith(last));
  if (!matches.length) return;
  if (matches.length === 1) {
    parts[parts.length - 1] = matches[0];
    input.value = `${parts.join(' ')} `;
    return;
  }
  let common = matches[0];
  while (!matches.every((m) => m.startsWith(common))) common = common.slice(0, -1);
  if (common.length > last.length) {
    parts[parts.length - 1] = common;
    input.value = parts.join(' ');
  } else {
    print(matches.join('  '), 'dim');
    screen.scrollTop = screen.scrollHeight;
  }
}

function open() {
  if (dialog.open) return;
  if (!output.childElementCount) print(data.welcome, 'dim');
  dialog.showModal();
  input.focus();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  run(input.value);
  input.value = '';
  screen.scrollTop = screen.scrollHeight;
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Tab' && !e.shiftKey && input.value) {
    complete();
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    cursor = Math.max(0, Math.min(history.length, cursor + (e.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[cursor] ?? '';
  } else if (e.key === 'l' && e.ctrlKey) {
    commands.clear('');
  } else return;
  e.preventDefault();
});

document.querySelector('.terminal-open')?.addEventListener('click', open);
dialog.querySelector('.close')!.addEventListener('click', () => dialog.close());
// Clic en el fondo cierra; clic en la pantalla devuelve el foco sin estropear una selección
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
  else if (e.target === screen && !getSelection()?.toString()) input.focus();
});

document.addEventListener('keydown', (e) => {
  // Con Ctrl+K se cambia a la búsqueda: la terminal se cierra para no quedar debajo
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    if (dialog.open) dialog.close();
    return;
  }
  const typing = (e.target as HTMLElement).closest('input, textarea, select, [contenteditable]');
  if (e.key === '`' && !typing && !document.querySelector('dialog[open]')) {
    e.preventDefault();
    open();
  }
});
