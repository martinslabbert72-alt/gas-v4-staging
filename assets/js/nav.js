// Mobile nav toggle + active link marking. No deps.
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav-list');
  if (toggle && list) {
    toggle.addEventListener('click', () => {
      const open = list.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  const path = location.pathname.replace(/\/+$/, '') || '/index.html';
  document.querySelectorAll('.nav-list a').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href) return;
    if (href === path || (path === '/' && href === '/index.html') || (path.endsWith('/index.html') && href === '/index.html')) {
      a.setAttribute('aria-current', 'page');
    }
  });
})();
