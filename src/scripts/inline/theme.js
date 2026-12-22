// Antes de pintar: marca que hay JS y aplica el tema guardado o el del sistema.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  let theme = null;
  try {
    theme = localStorage.getItem('theme');
  } catch {}
  if (theme !== 'light' && theme !== 'dark') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.dataset.theme = theme;
})();
