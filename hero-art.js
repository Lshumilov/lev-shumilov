(() => {
  document.querySelectorAll('.hero-art').forEach((art) => {
    const dialog = art.querySelector('dialog');
    if (!dialog?.showModal) return;
    const switches = dialog.querySelectorAll('[data-art-select]');
    const images = dialog.querySelectorAll('[data-art-image]');
    const select = (screen) => {
      switches.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.artSelect === screen)));
      images.forEach((image) => { image.hidden = image.dataset.artImage !== screen; });
    };
    art.querySelectorAll('[data-art-screen]').forEach((link) => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        select(link.dataset.artScreen);
        dialog.showModal();
      });
    });
    switches.forEach((button) => button.addEventListener('click', () => select(button.dataset.artSelect)));
    dialog.querySelector('.hero-art__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target.classList.contains('hero-art__stage')) dialog.close();
    });
  });
})();
