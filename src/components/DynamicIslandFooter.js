export function initDynamicIslandFooter() {
  const mount = document.getElementById('global-footer') || document.querySelector('footer');
  if (!mount) return;

  const wrapper = document.createElement('footer');
  wrapper.className = 'footer-wrapper';
  wrapper.innerHTML = `
    <div class="footer-island">
      <div class="footer-grid">
        <div class="footer-about">
          <a href="/" class="logo-wrapper" aria-label="CogniX Developers Home">
            <img src="/images/cognix-logo-dark.png" alt="CogniX Developers Logo" class="nav-logo-img logo-for-dark" style="height:44px;" />
            <img src="/images/cognix-logo-light.png" alt="CogniX Developers Logo" class="nav-logo-img logo-for-light" style="height:44px;" />
          </a>
          <p>A brand by CogniX Developers. We design and develop complete web solutions — from idea to launch.</p>
          <div class="footer-socials">
            <a href="https://www.instagram.com/cognix_developers?igsh=Z2k2azVlYjRweWti" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="Instagram"><i data-lucide="instagram"></i></a>
            <a href="https://wa.me/917010982633" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="WhatsApp"><i data-lucide="phone"></i></a>
            <a href="https://www.linkedin.com/company/cognixdevelopers/" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="LinkedIn"><i data-lucide="linkedin"></i></a>
            <a href="mailto:cognixdevelopers@gmail.com" class="social-icon-btn" aria-label="Gmail"><i data-lucide="mail"></i></a>
          </div>
        </div>

        <div class="footer-links">
          <h4>Navigation</h4>
          <ul>
            <li><a href="/"><i data-lucide="home"></i> Home</a></li>
            <li><a href="/about.html"><i data-lucide="info"></i> About Us</a></li>
            <li><a href="/services.html"><i data-lucide="cpu"></i> Services</a></li>
            <li><a href="/projects.html"><i data-lucide="folder"></i> Projects</a></li>
            <li><a href="/team.html"><i data-lucide="users"></i> Our Team</a></li>
            <li><a href="/contact.html"><i data-lucide="phone"></i> Contact Us</a></li>
          </ul>
        </div>

        <div class="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/get-started.html"><i data-lucide="sparkles"></i> Get Started</a></li>
            <li><a href="/services.html#student"><i data-lucide="graduation-cap"></i> Student Projects</a></li>
            <li><a href="tel:+917010982633"><i data-lucide="phone-call"></i> +91 7010982633</a></li>
            <li><a href="mailto:cognixdevelopers@gmail.com"><i data-lucide="mail"></i> cognixdevelopers@gmail.com</a></li>
            <li><a href="https://www.linkedin.com/company/cognixdevelopers/" target="_blank" rel="noopener noreferrer"><i data-lucide="linkedin"></i> LinkedIn</a></li>
          </ul>
        </div>

        <div class="footer-links">
          <h4>Newsletter</h4>
          <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:14px;">Subscribe to our newsletter for development insights.</p>
          <form class="newsletter-form">
            <input type="email" placeholder="Email Address" required class="form-control" aria-label="Email Address" />
            <button type="submit" class="btn btn-primary" aria-label="Subscribe"><i data-lucide="send"></i></button>
          </form>
        </div>
      </div>
    </div>

    <div class="footer-copyright-capsule">
      <span>&copy; 2026 CogniX Developers. All rights reserved.</span>
      <span>•</span>
      <span>Designed &amp; Developed with Passion</span>
    </div>
  `;

  mount.replaceWith(wrapper);

  const newsletterForm = wrapper.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Subscribed successfully!');
      newsletterForm.reset();
    });
  }
}
