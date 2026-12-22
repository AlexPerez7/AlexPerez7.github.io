(() => {
  const el = document.currentScript.previousElementSibling;
  const words = JSON.parse(el.dataset.words);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // Si el nombre ya no se teclea (visita repetida), no hay que esperarlo
  const delay = 'typedSeen' in document.documentElement.dataset ? 400 : Number(el.dataset.delay);
  const visible = async () => {
    while (document.hidden) await wait(500);
  };

  const node = document.createTextNode('');
  const caret = document.createElement('span');
  caret.className = 'caret blink';
  el.replaceChildren(node, caret);

  (async () => {
    await wait(delay);
    for (let w = 0; ; w = (w + 1) % words.length) {
      const word = words[w];
      caret.classList.remove('blink'); // cursor fijo mientras escribe o borra
      for (let i = 1; i <= word.length; i++) {
        node.data = word.slice(0, i);
        await wait(40 + Math.random() * 50);
      }
      caret.classList.add('blink');
      await wait(2200);
      await visible();
      caret.classList.remove('blink');
      for (let i = word.length - 1; i >= 0; i--) {
        node.data = word.slice(0, i);
        await wait(28);
      }
      await wait(350);
    }
  })();
})();
