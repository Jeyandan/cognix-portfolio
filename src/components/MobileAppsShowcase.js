import { MOBILE_APPS, DEVELOPER_PROFILE } from '../data/mobileApps.js';

function createAppCardMarkup(app, asProjectCard = false) {
  const accentClass = app.accentTone === 'crimson-gold' ? 'app-card-crimson' : '';
  const dataAttr = asProjectCard ? 'data-category="mobile"' : '';
  const baseClass = asProjectCard ? 'project-card mobile-app-card reveal active' : 'card mobile-app-card reveal';

  return `
    <article class="${baseClass} ${accentClass}" ${dataAttr} data-app-id="${app.id}">
      <div class="mobile-app-mockup-wrap">
        <div class="phone-mockup-3d">
          <div class="phone-dynamic-island" aria-hidden="true"></div>
          <div class="phone-screen">
            <img src="${app.screenshots[0]}" alt="${app.name} official screenshot" loading="lazy" />
          </div>
          <div class="phone-glass-glare" aria-hidden="true"></div>
        </div>
      </div>

      <div class="mobile-app-body">
        <div class="mobile-app-header">
          <img src="${app.icon}" alt="${app.name} icon" class="mobile-app-icon" loading="lazy" />
          <div>
            <div class="mobile-app-badges">
              <span class="project-tag"><i data-lucide="smartphone" style="width:12px;height:12px;"></i> ${app.platform}</span>
              <span class="project-tag">${app.appCategory}</span>
            </div>
            <h3>${app.name}</h3>
            <p class="mobile-app-cat-label">${app.projectCategory}</p>
          </div>
        </div>

        <p class="mobile-app-desc">${app.description}</p>

        <div class="mobile-app-actions">
          <button type="button" class="btn btn-outline" data-open-app="${app.id}">
            <i data-lucide="eye"></i> View Details
          </button>
          <a href="${app.playUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary play-store-btn">
            <i data-lucide="play"></i> View on Google Play
          </a>
        </div>
      </div>
    </article>
  `;
}

function ensureModalExists() {
  if (document.getElementById('mobile-app-modal')) return;

  const modal = document.createElement('div');
  modal.id = 'mobile-app-modal';
  modal.className = 'modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'mobile-modal-title');
  modal.innerHTML = `
    <div class="modal-content mobile-modal-content">
      <button type="button" class="modal-close" data-close-app-modal aria-label="Close">&times;</button>

      <div class="mobile-modal-top">
        <img id="mobile-modal-icon" src="" alt="" class="mobile-app-icon mobile-modal-icon" />
        <div>
          <div id="mobile-modal-badges" class="mobile-app-badges" style="margin-bottom:6px;"></div>
          <h2 id="mobile-modal-title" class="text-gold" style="font-size:clamp(1.35rem,2.4vw,1.85rem);"></h2>
          <p id="mobile-modal-publisher" class="text-muted" style="font-size:0.86rem; margin-top:4px;"></p>
        </div>
      </div>

      <div class="mobile-carousel-wrap">
        <div class="mobile-carousel-viewport">
          <div id="mobile-carousel-track" class="mobile-carousel-track"></div>
        </div>
        <div class="carousel-controls">
          <button type="button" class="carousel-btn" id="mobile-prev-shot" aria-label="Previous screenshot">
            <i data-lucide="chevron-left"></i>
          </button>
          <div id="mobile-shot-dots" class="carousel-dots"></div>
          <button type="button" class="carousel-btn" id="mobile-next-shot" aria-label="Next screenshot">
            <i data-lucide="chevron-right"></i>
          </button>
        </div>
        <p class="text-muted" style="text-align:center; font-size:0.78rem; margin-top:6px;">Click any screenshot to enlarge • Swipe or use arrows to browse</p>
      </div>

      <div class="modal-body">
        <h4>Application Overview</h4>
        <p id="mobile-modal-desc" class="text-muted"></p>

        <h4>Key Features</h4>
        <ul id="mobile-modal-features" class="mobile-features-list"></ul>

        <h4>Platform &amp; Publisher Details</h4>
        <div id="mobile-modal-meta" class="mobile-meta-grid"></div>

        <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:20px;">
          <a id="mobile-modal-play" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary play-store-btn">
            <i data-lucide="play"></i> View on Google Play
          </a>
          <a href="${DEVELOPER_PROFILE.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
            <i data-lucide="external-link"></i> Publisher Profile
          </a>
        </div>
      </div>
    </div>
  `;

  const lightbox = document.createElement('div');
  lightbox.id = 'mobile-screenshot-lightbox';
  lightbox.className = 'modal-overlay';
  lightbox.innerHTML = `
    <div class="lightbox-inner">
      <button type="button" class="modal-close" id="close-lightbox" aria-label="Close enlarged screenshot">&times;</button>
      <img id="lightbox-img" src="" alt="Enlarged application screenshot" />
    </div>
  `;

  document.body.appendChild(modal);
  document.body.appendChild(lightbox);
}

export function initMobileAppsShowcase() {
  const homeGrid = document.getElementById('mobile-apps-home-grid');
  const projectsGrid = document.getElementById('projects-grid');

  if (!homeGrid && !projectsGrid) return;

  if (homeGrid) {
    homeGrid.innerHTML = MOBILE_APPS.map((app) => createAppCardMarkup(app, false)).join('');
  }

  if (projectsGrid) {
    const mobileMarkup = MOBILE_APPS.map((app) => createAppCardMarkup(app, true)).join('');
    projectsGrid.insertAdjacentHTML('beforeend', mobileMarkup);
  }

  ensureModalExists();
  bindPhoneTilt();
  bindModalInteractions();
}

function bindPhoneTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 960) {
    return;
  }

  document.querySelectorAll('.mobile-app-card').forEach((card) => {
    const phone = card.querySelector('.phone-mockup-3d');
    if (!phone) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      phone.style.transform = `rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      phone.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  });
}

function bindModalInteractions() {
  const modal = document.getElementById('mobile-app-modal');
  const lightbox = document.getElementById('mobile-screenshot-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const track = document.getElementById('mobile-carousel-track');
  const dotsWrap = document.getElementById('mobile-shot-dots');
  const prevBtn = document.getElementById('mobile-prev-shot');
  const nextBtn = document.getElementById('mobile-next-shot');

  let currentShots = [];
  let currentIndex = 0;
  let touchStartX = 0;

  function renderCarouselSlide(idx) {
    if (!currentShots.length) return;
    currentIndex = (idx + currentShots.length) % currentShots.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  function openAppModal(appId) {
    const app = MOBILE_APPS.find((a) => a.id === appId);
    if (!app) return;

    document.getElementById('mobile-modal-icon').src = app.icon;
    document.getElementById('mobile-modal-icon').alt = `${app.name} icon`;
    document.getElementById('mobile-modal-title').textContent = app.name;
    document.getElementById('mobile-modal-publisher').innerHTML =
      `Published by <strong>${DEVELOPER_PROFILE.publisher}</strong>`;
    document.getElementById('mobile-modal-badges').innerHTML = `
      <span class="project-tag">${app.platform}</span>
      <span class="project-tag">${app.projectCategory}</span>
      <span class="project-tag">${app.appCategory}</span>
    `;
    document.getElementById('mobile-modal-desc').textContent = app.description;
    document.getElementById('mobile-modal-features').innerHTML = app.features
      .map((f) => `<li><i data-lucide="check-circle" style="width:15px;height:15px;color:var(--gold-text);flex-shrink:0;"></i><span>${f}</span></li>`)
      .join('');
    document.getElementById('mobile-modal-meta').innerHTML = `
      <div class="card card-sm"><span>Platform</span><strong>${app.platform}</strong></div>
      <div class="card card-sm"><span>Package ID</span><strong>${app.packageId}</strong></div>
      <div class="card card-sm"><span>Category</span><strong>${app.appCategory}</strong></div>
      <div class="card card-sm"><span>Publisher</span><strong>${DEVELOPER_PROFILE.publisher}</strong></div>
    `;
    document.getElementById('mobile-modal-play').href = app.playUrl;

    currentShots = app.screenshots;
    currentIndex = 0;
    track.innerHTML = currentShots
      .map(
        (src, i) => `
          <div class="mobile-carousel-slide">
            <img src="${src}" alt="${app.name} screenshot ${i + 1}" class="mobile-modal-shot" data-enlarge-shot="${src}" />
          </div>
        `
      )
      .join('');

    dotsWrap.innerHTML = currentShots
      .map(
        (_, i) => `<button type="button" class="carousel-dot ${i === 0 ? 'active' : ''}" data-shot-dot="${i}" aria-label="Screenshot ${i + 1}"></button>`
      )
      .join('');

    dotsWrap.querySelectorAll('[data-shot-dot]').forEach((dot) => {
      dot.addEventListener('click', () => renderCarouselSlide(Number(dot.dataset.shotDot)));
    });

    track.querySelectorAll('[data-enlarge-shot]').forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.dataset.enlargeShot;
        lightbox.classList.add('active');
      });
    });

    renderCarouselSlide(0);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (window.lucide) window.lucide.createIcons();
  }

  function closeAppModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-app]');
    if (trigger) {
      openAppModal(trigger.dataset.openApp);
    }
  });

  modal.querySelector('[data-close-app-modal]').addEventListener('click', closeAppModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeAppModal();
  });

  prevBtn.addEventListener('click', () => renderCarouselSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => renderCarouselSlide(currentIndex + 1));

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 40) {
      renderCarouselSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  document.getElementById('close-lightbox').addEventListener('click', () => {
    lightbox.classList.remove('active');
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });
}
