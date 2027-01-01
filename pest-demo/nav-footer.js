/* nav-footer.js — injects shared header & footer on all inner pages */
(function () {
  const HEADER_HTML = `
  <header id="header" class="scrolled">
    <div class="nav-inner">
      <a href="index.html" class="logo">
        <img src="logo.svg" alt="PestShield Logo" class="logo-img" />
      </a>
      <nav class="nav-links">
        <a href="index.html">Home</a>
        <span class="nav-item-dropdown">
          <a href="services.html">Pest Services <span class="dropdown-arrow">▼</span></a>
          <div class="nav-dropdown nav-dropdown--services">
            <a href="pest-termites.html">🪵 Termites</a>
            <a href="pest-cockroaches.html">🪳 Cockroaches</a>
            <a href="pest-mosquitoes.html">🦟 Mosquitoes</a>
            <a href="pest-houseflies.html">🪰 Houseflies</a>
            <a href="pest-rodents.html">🐀 Rodents</a>
            <a href="pest-ants.html">🐜 Ants</a>
            <div class="nav-dropdown-divider"></div>
            <a href="services.html" class="dropdown-view-all">View All Services →</a>
          </div>
        </span>
        <span class="nav-item-dropdown">
          <a href="products.html">Our Products <span class="dropdown-arrow">▼</span></a>
          <div class="nav-dropdown">
            <span class="nav-dropdown-group-label">PestShield Range</span>
            <a href="product-Rodent Wax Blocks.html">Rodent Wax Blocks</a>
            <a href="product-residual-spray.html">Residual Insect Spray</a>
            <a href="product-roach-gel.html">Cockroach Gel Bait</a>
            <a href="product-fly-bait-small.html">Fly Bait Sachet</a>
            <a href="product-ant-gel.html">Ant Gel Bait</a>
            <a href="product-fly-bait-large.html">Fly Bait Tub</a>
            <a href="product-surface-spray.html">Surface Insect Spray</a>
            <div class="nav-dropdown-divider"></div>
            <span class="nav-dropdown-group-label">Other Products</span>
            <a href="product-termite-liquid.html">Termite Barrier Liquid</a>
            <a href="product-wood-clear.html">Clear Wood Protector</a>
            <a href="product-wood-brown.html">Brown Wood Protector</a>
            <a href="product-wood-aerosol.html">Wood Care Aerosol</a>
            <a href="product-fly-trap.html">Fly Trap Bottle</a>
            <div class="nav-dropdown-divider"></div>
            <a href="products.html" class="dropdown-view-all">View All Products →</a>
          </div>
        </span>
        <a href="index.html#about">About Us</a>
        <a href="index.html#contact" class="nav-cta">Free Inspection</a>
      </nav>
      <button class="hamburger" id="hamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      <a href="index.html">Home</a>
      <span class="mobile-dropdown-header">Pest Services</span>
      <a href="pest-termites.html" class="mobile-sub-link">🪵 Termites</a>
      <a href="pest-cockroaches.html" class="mobile-sub-link">🪳 Cockroaches</a>
      <a href="pest-mosquitoes.html" class="mobile-sub-link">🦟 Mosquitoes</a>
      <a href="pest-houseflies.html" class="mobile-sub-link">🪰 Houseflies</a>
      <a href="pest-rodents.html" class="mobile-sub-link">🐀 Rodents</a>
      <a href="pest-ants.html" class="mobile-sub-link">🐜 Ants</a>
      <a href="services.html">← All Pest Services</a>
      <span class="mobile-dropdown-header">PestShield Range</span>
      <a href="product-Rodent Wax Blocks.html" class="mobile-sub-link">Rodent Wax Blocks</a>
      <a href="product-residual-spray.html" class="mobile-sub-link">Residual Insect Spray</a>
      <a href="product-roach-gel.html" class="mobile-sub-link">Cockroach Gel Bait</a>
      <a href="product-fly-bait-small.html" class="mobile-sub-link">Fly Bait Sachet</a>
      <a href="product-ant-gel.html" class="mobile-sub-link">Ant Gel Bait</a>
      <a href="product-fly-bait-large.html" class="mobile-sub-link">Fly Bait Tub</a>
      <a href="product-surface-spray.html" class="mobile-sub-link">Surface Insect Spray</a>
      <span class="mobile-dropdown-header">Other Products</span>
      <a href="product-termite-liquid.html" class="mobile-sub-link">Termite Barrier Liquid</a>
      <a href="product-wood-clear.html" class="mobile-sub-link">Clear Wood Protector</a>
      <a href="product-wood-brown.html" class="mobile-sub-link">Brown Wood Protector</a>
      <a href="product-wood-aerosol.html" class="mobile-sub-link">Wood Care Aerosol</a>
      <a href="product-fly-trap.html" class="mobile-sub-link">Fly Trap Bottle</a>
      <a href="products.html">← All Products</a>
      <a href="index.html#about">About Us</a>
      <a href="index.html#contact">Free Inspection</a>
    </div>
  </header>`;

  const FOOTER_HTML = `
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <img src="logo-light.svg" alt="PestShield" class="footer-logo" />
        <p>Professional pest management for homes and businesses.</p>
        <div class="footer-socials">
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Instagram">ig</a>
          <a href="#" aria-label="WhatsApp">wa</a>
        </div>
      </div>
      <div class="footer-col">
        <h5>Pest Services</h5>
        <ul>
          <li><a href="pest-termites.html">Termite Management</a></li>
          <li><a href="pest-rodents.html">Rodent Control</a></li>
          <li><a href="pest-cockroaches.html">Cockroach Baiting</a></li>
          <li><a href="pest-mosquitoes.html">Mosquito Control</a></li>
          <li><a href="pest-houseflies.html">Housefly Management</a></li>
          <li><a href="pest-ants.html">Ant Control</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Our Products</h5>
        <ul>
          <li><a href="product-Rodent Wax Blocks.html">Rodent Wax Blocks</a></li>
          <li><a href="product-residual-spray.html">Residual Insect Spray</a></li>
          <li><a href="product-roach-gel.html">Cockroach Gel Bait</a></li>
          <li><a href="product-fly-bait-small.html">Fly Bait Sachet</a></li>
          <li><a href="product-ant-gel.html">Ant Gel Bait</a></li>
          <li><a href="product-fly-bait-large.html">Fly Bait Tub</a></li>
          <li><a href="product-surface-spray.html">Surface Insect Spray</a></li>
          <li><a href="product-termite-liquid.html">Termite Barrier Liquid</a></li>
          <li><a href="product-wood-clear.html">Clear Wood Protector</a></li>
          <li><a href="product-wood-brown.html">Brown Wood Protector</a></li>
          <li><a href="product-wood-aerosol.html">Wood Care Aerosol</a></li>
          <li><a href="product-fly-trap.html">Fly Trap Bottle</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Contact Us</h5>
        <ul class="footer-contact-list">
          <li class="footer-contact-whatsapp"><a href="index.html#contact"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="whatsapp-icon"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>+92 000 0000000</a></li>
          <li><a href="mailto:hello@example.com">hello@example.com</a></li>
          <li>12 Sample Street, Demo City</li>
          <li>Mon–Sat · 8:00 AM – 7:00 PM</li>
        </ul>
      </div>
    </div>

    
    
    <div class="footer-bottom">
      <p class="dev-credit">Copyright © 2027. All Rights Reserved by PestShield (Demo). Designed &amp; Developed by <a href="https://shykhsubi99.github.io/portfolio/" target="_blank" rel="noopener">SubhanDev</a></p>
      <p>Privacy Policy · Terms of Service</p>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', HEADER_HTML);
  document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Mark active link in dropdowns
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-dropdown a, .mobile-sub-link, .nav-links > a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.style.color = 'var(--green-light)';
      link.style.fontWeight = '700';
    }
  });
})();
