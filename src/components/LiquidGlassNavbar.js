import { toggleTheme } from './ThemeProvider.js';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about.html', label: 'About' },
  { href: '/services.html', label: 'Services' },
  { href: '/projects.html', label: 'Projects' },
  { href: '/team.html', label: 'Team' },
  { href: '/contact.html', label: 'Contact' },
];

function isLinkActive(href, currentPath) {
  if (href === '/') {
    return currentPath === '/' || currentPath.endsWith('/index.html') || currentPath === '/index.html';
  }
  return currentPath.endsWith(href) || currentPath.includes(href.replace('.html', ''));
}

export function initLiquidGlassNavbar() {
  const mount = document.getElementById('global-navbar') || document.querySelector('nav.navbar');
  if (!mount) return;

  const currentPath = window.location.pathname;
  const linksHtml = NAV_ITEMS.map((item) => {
    const active = isLinkActive(item.href, currentPath) ? 'active' : '';
    return `<li><a href="${item.href}" class="${active}">${item.label}</a></li>`;
  }).join('');

  const mobileLinksHtml = NAV_ITEMS.map((item) => {
    const active = isLinkActive(item.href, currentPath) ? 'active' : '';
    return `<a href="${item.href}" class="${active}"><span>${item.label}</span><i data-lucide="chevron-right" style="width:16px;height:16px;"></i></a>`;
  }).join('');

  const shell = document.createElement('header');
  shell.className = 'navbar-shell';
  shell.innerHTML = `
    <nav class="navbar" aria-label="Primary Navigation">
      <div class="nav-container">
        <a href="/" class="logo-wrapper" aria-label="CogniX Developers Home">
          <img src="/images/cognix-logo-dark.png" alt="CogniX Developers Logo" class="nav-logo-img logo-for-dark" />
          <img src="/images/cognix-logo-light.png" alt="CogniX Developers Logo" class="nav-logo-img logo-for-light" />
        </a>

        <ul class="nav-links">${linksHtml}</ul>

        <div class="nav-actions">
          <button type="button" class="theme-toggle" aria-label="Toggle theme" aria-pressed="false">
            <span class="theme-toggle-thumb"></span>
            <span class="theme-toggle-icon sun"><i data-lucide="sun"></i></span>
            <span class="theme-toggle-icon moon"><i data-lucide="moon"></i></span>
          </button>
          <a href="/get-started.html" class="btn btn-primary nav-cta-btn">Get Started</a>
          <button type="button" class="menu-toggle" aria-label="Open menu" aria-expanded="false">
            <i data-lucide="menu"></i>
          </button>
        </div>
      </div>

      <div class="dynamic-island-menu" aria-label="Mobile Navigation">
        ${mobileLinksHtml}
        <a href="/get-started.html" class="btn btn-primary">Get Started <i data-lucide="arrow-right"></i></a>
      </div>
    </nav>
  `;

  mount.replaceWith(shell);

  const navbar = shell.querySelector('.navbar');
  const toggleBtn = shell.querySelector('.theme-toggle');
  const menuBtn = shell.querySelector('.menu-toggle');

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  toggleBtn.setAttribute('aria-pressed', String(currentTheme === 'dark'));

  toggleBtn.addEventListener('click', () => {
    toggleTheme();
  });

  menuBtn.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  shell.querySelectorAll('.dynamic-island-menu a').forEach((link) => {
    link.addEventListener('click', () => {
      navbar.classList.remove('menu-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  const handleScroll = () => {
    navbar.classList.toggle('sticky', window.scrollY > 36);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}
