// Inline y justo después del texto: se vacía antes del primer pintado, sin parpadeo.
(() => {
  const el = document.currentScript.previousElementSibling;
  const text = el.dataset.text;
  const key = 'typed:' + text;
  try {
    if (sessionStorage.getItem(key)) {
      document.documentElement.dataset.typedSeen = '';
      return;
    }
    sessionStorage.setItem(key, '1');
  } catch {}
  const node = document.createTextNode('');
  const caret = document.createElement('span');
  caret.className = 'caret';
  el.replaceChildren(node, caret);

  let i = 0;
  const tick = () => {
    node.data = text.slice(0, ++i);
    if (i >= text.length) {
      caret.classList.add('done');
      return;
    }
    // Ritmo humano: variación aleatoria y una pausa breve tras cada espacio
    const pause = text[i - 1] === ' ' ? 90 : 0;
    setTimeout(tick, 45 + Math.random() * 55 + pause);
  };
  setTimeout(tick, Number(el.dataset.delay));
})();
