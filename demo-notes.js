(() => {
  const query = new URLSearchParams(location.search);
  if (self !== top || query.has('showcase_preview') || query.get('rec') === '1') return;
  const panel = document.querySelector('aside.nx-info');
  if (!panel) return;
  const details = panel.querySelector('details');
  const summary = panel.querySelector('summary');
  panel.hidden = false;
  document.addEventListener('pointerdown', e => {
    if (details.open && !panel.contains(e.target)) details.open = false;
  }, true);
  document.addEventListener('keydown', e => {
    if (details.open && e.key === 'Escape') {
      details.open = false;
      summary.focus({preventScroll:true});
    }
  });
})();
