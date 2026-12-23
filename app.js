(() => {
  const filterPills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.exhibit-card');
  const btnAssembled = document.getElementById('btn-view-assembled');
  const btnDissected = document.getElementById('btn-view-dissected');
  const btnTheme = document.getElementById('btn-theme');
  const themeLabel = document.getElementById('theme-label');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filter || 'all';
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('active', active);
        p.setAttribute('aria-selected', String(active));
      });
      cards.forEach((card) => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  function setPreviewMode(dissected) {
    document.body.classList.toggle('preview-dissected', dissected);
    btnAssembled?.classList.toggle('active', !dissected);
    btnDissected?.classList.toggle('active', dissected);
  }

  btnAssembled?.addEventListener('click', () => setPreviewMode(false));
  btnDissected?.addEventListener('click', () => setPreviewMode(true));

  btnTheme?.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('theme-light');
    document.body.classList.toggle('theme-dark', !isLight);
    if (themeLabel) {
      themeLabel.textContent = isLight ? 'Obsidian Dark' : 'Gallery Light';
    }
  });
})();
