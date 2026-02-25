(() => {
  const focusableSelector = 'a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])';

  function trapFocus(container, event) {
    const items = [...container.querySelectorAll(focusableSelector)];
    if (!items.length || event.key !== 'Tab') return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const lang = document.querySelector('[data-lang]');
  if (lang) {
    const trigger = lang.querySelector('.lang-trigger');
    trigger?.addEventListener('click', () => {
      lang.classList.toggle('open');
      trigger.setAttribute('aria-expanded', lang.classList.contains('open') ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
      if (!lang.contains(e.target)) {
        lang.classList.remove('open');
        trigger?.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const drawer = document.querySelector('[data-drawer]');
  const overlay = document.querySelector('[data-drawer-overlay]');
  const openBtn = document.querySelector('[data-drawer-open]');
  const closeBtn = document.querySelector('[data-drawer-close]');

  const closeDrawer = () => {
    if (!drawer) return;
    drawer.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.classList.remove('body-lock');
    openBtn?.focus();
  };

  openBtn?.addEventListener('click', () => {
    drawer?.classList.add('open');
    overlay?.classList.add('open');
    document.body.classList.add('body-lock');
    const first = drawer?.querySelector(focusableSelector);
    first?.focus();
  });
  closeBtn?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);

  const modalWrap = document.querySelector('[data-modal]');
  const modal = modalWrap?.querySelector('.modal');
  const modalOpen = document.querySelectorAll('[data-open-policy]');
  const modalClose = modalWrap?.querySelectorAll('[data-close-policy]');

  const closeModal = () => {
    modalWrap?.classList.remove('open');
    document.body.classList.remove('body-lock');
  };

  modalOpen.forEach((btn) => btn.addEventListener('click', (e) => {
    e.preventDefault();
    modalWrap?.classList.add('open');
    document.body.classList.add('body-lock');
    modal?.querySelector(focusableSelector)?.focus();
  }));
  modalClose?.forEach((btn) => btn.addEventListener('click', closeModal));
  modalWrap?.addEventListener('click', (e) => {
    if (e.target === modalWrap) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
      lang?.classList.remove('open');
    }
    if (drawer?.classList.contains('open')) trapFocus(drawer, e);
    if (modalWrap?.classList.contains('open') && modal) trapFocus(modal, e);
  });

  const faqItems = [...document.querySelectorAll('.faq-item')];
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    btn?.addEventListener('click', () => {
      faqItems.forEach((x) => x.classList.remove('open'));
      item.classList.add('open');
    });
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
})();
