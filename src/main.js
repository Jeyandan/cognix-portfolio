import { initThemeProvider } from './components/ThemeProvider.js';
import { initCircuitBackground } from './components/CircuitBackground.js';
import { initLiquidGlassNavbar } from './components/LiquidGlassNavbar.js';
import { initDynamicIslandFooter } from './components/DynamicIslandFooter.js';
import { initHero3DProcessor } from './components/Hero3DProcessor.js';
import { initMobileAppsShowcase } from './components/MobileAppsShowcase.js';
import { initGoogleAnalytics, trackEvent } from './components/Analytics.js';

document.addEventListener('DOMContentLoaded', () => {
  initGoogleAnalytics();
  initThemeProvider();
  initCircuitBackground();
  initLiquidGlassNavbar();
  initDynamicIslandFooter();
  initHero3DProcessor();
  initMobileAppsShowcase();

  initScrollReveal();
  initButtonRipple();
  initCardGlowEffects();
  initBackToTop();

  initTestimonialCarousel();
  initAboutCounters();
  initProjectFiltering();
  initWeb3Form('contact-form');
  initWeb3Form('get-started-form');
  initGetStartedWizard();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initButtonRipple() {
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;

    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    const rect = btn.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.className = 'ripple';

    const oldRipple = btn.querySelector('.ripple');
    if (oldRipple) oldRipple.remove();
    btn.appendChild(circle);
  });
}

function initCardGlowEffects() {
  const cards = document.querySelectorAll('.card, .project-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

function initBackToTop() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = `<i data-lucide="arrow-up"></i>`;
  document.body.appendChild(btn);

  window.addEventListener(
    'scroll',
    () => {
      btn.classList.toggle('active', window.scrollY > 450);
    },
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initTestimonialCarousel() {
  const carousel = document.querySelector('.testimonials-carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.testimonial-slide'));
  const dotsContainer = carousel.querySelector('.carousel-dots');
  const btnPrev = carousel.querySelector('.carousel-btn-prev');
  const btnNext = carousel.querySelector('.carousel-btn-next');

  if (!track || !slides.length || !dotsContainer) return;

  let currentIndex = 0;
  let timer = null;

  dotsContainer.innerHTML = '';
  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Go to testimonial ${idx + 1}`);
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === currentIndex));
  }

  function startAutoplay() {
    timer = setInterval(() => goToSlide(currentIndex + 1), 5000);
  }

  function resetAutoplay() {
    clearInterval(timer);
    startAutoplay();
  }

  if (btnNext) btnNext.addEventListener('click', () => { goToSlide(currentIndex + 1); resetAutoplay(); });
  if (btnPrev) btnPrev.addEventListener('click', () => { goToSlide(currentIndex - 1); resetAutoplay(); });

  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', startAutoplay);
  startAutoplay();
}

function initAboutCounters() {
  const counters = document.querySelectorAll('.counter-number');
  if (!counters.length) return;

  const countUp = (el) => {
    const target = parseFloat(el.getAttribute('data-target') || '0');
    const isPercent = el.getAttribute('data-format') === 'percent';
    const isPlus = el.getAttribute('data-format') === 'plus';
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = progress * (2 - progress);
      const val = eased * target;
      el.textContent = target % 1 === 0 ? Math.floor(val) : val.toFixed(1);
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = `${target}${isPercent ? '%' : isPlus ? '+' : ''}`;
      }
    }

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => observer.observe(c));
}

function initProjectFiltering() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projects = document.querySelectorAll('.project-card');
  if (!filterTabs.length || !projects.length) return;

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const category = tab.getAttribute('data-filter');

      projects.forEach((project) => {
        const categories = (project.getAttribute('data-category') || '').split(' ');
        const match = category === 'all' || categories.includes(category);
        project.style.display = match ? 'flex' : 'none';
      });
    });
  });
}

function initWeb3Form(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let statusBox = form.querySelector('.form-status');
    if (!statusBox) {
      statusBox = document.createElement('div');
      statusBox.className = 'form-status';
      form.insertBefore(statusBox, form.firstChild);
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const origContent = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const res = await response.json();
      if (response.status === 200) {
        if (formId === 'get-started-form') {
          trackEvent('get_started_submit', {
            service: payload.service || 'unspecified',
            budget_inr: payload.budget_inr || 'unspecified',
            timeline: payload.timeline || 'unspecified',
          });
        } else if (formId === 'contact-form') {
          trackEvent('contact_form_submit', { form_id: formId });
        }
        statusBox.className = 'form-status success';
        statusBox.style.display = 'block';
        statusBox.innerHTML = '<strong>Success!</strong> Your enquiry has been sent. We will respond shortly.';
        form.reset();
      } else {
        throw new Error(res.message || 'Submission failed');
      }
    } catch (err) {
      statusBox.className = 'form-status error';
      statusBox.style.display = 'block';
      statusBox.innerHTML = '<strong>Error!</strong> Failed to send. Please contact us directly via email or WhatsApp.';
    } finally {
      submitBtn.innerHTML = origContent;
      submitBtn.disabled = false;
    }
  });
}

function initGetStartedWizard() {
  const form = document.getElementById('get-started-form');
  if (!form) return;

  const steps = Array.from(form.querySelectorAll('.wizard-step'));
  const pills = Array.from(document.querySelectorAll('.island-step-pill'));
  const prevBtns = form.querySelectorAll('[data-wizard-prev]');
  const nextBtns = form.querySelectorAll('[data-wizard-next]');
  let current = 0;

  function showStep(idx) {
    current = Math.max(0, Math.min(idx, steps.length - 1));
    steps.forEach((s, i) => s.classList.toggle('active', i === current));
    pills.forEach((p, i) => p.classList.toggle('active', i === current));
  }

  pills.forEach((pill, idx) => {
    pill.addEventListener('click', () => {
      if (idx <= current || validateStep(steps[current])) {
        showStep(idx);
      }
    });
  });

  nextBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (validateStep(steps[current])) {
        showStep(current + 1);
      }
    });
  });

  prevBtns.forEach((btn) => {
    btn.addEventListener('click', () => showStep(current - 1));
  });

  function validateStep(stepEl) {
    const required = stepEl.querySelectorAll('[required]');
    for (const field of required) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return false;
      }
    }
    return true;
  }

  showStep(0);
}
