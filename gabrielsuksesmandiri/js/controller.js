/**
 * ═══════════════════════════════════════════
 * PT Gabriel Sukses Mandiri — Controller
 * MVC Architecture | controller.js
 * ═══════════════════════════════════════════
 */

const AppController = {
  currentPage: 'home',

  /**
   * Bootstrap: render nav, render initial page, bind global events
   */
  init() {
    // Render nav
    document.getElementById('app-nav').innerHTML = AppView.renderNav(AppModel.navigation, AppModel.company);

    // Render home on load
    this.showPage('home');

    // Bind nav clicks (event delegation)
    document.addEventListener('click', (e) => {
      const navTarget = e.target.closest('[data-nav]');
      if (navTarget) {
        e.preventDefault();
        const page = navTarget.dataset.nav;
        this.showPage(page);
      }
    });

    // Hamburger toggle
    document.addEventListener('click', (e) => {
      if (e.target.closest('#hamburgerBtn')) {
        this.toggleMobileMenu();
      }
    });

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.page) {
        this.showPage(e.state.page, false);
      }
    });
  },

  /**
   * Navigate to a page
   * @param {string} name - page id (home | about | products | portfolio | contact)
   * @param {boolean} pushHistory - whether to push to browser history
   */
  showPage(name, pushHistory = true) {
    this.currentPage = name;

    // Render page content
    const pageEl = document.getElementById('app-main');
    switch (name) {
      case 'home':
        pageEl.innerHTML = AppView.renderHome(AppModel);
        break;
      case 'about':
        pageEl.innerHTML = AppView.renderAbout(AppModel);
        break;
      case 'products':
        pageEl.innerHTML = AppView.renderProducts(AppModel);
        break;
      case 'portfolio':
        pageEl.innerHTML = AppView.renderPortfolio(AppModel);
        break;
      case 'contact':
        pageEl.innerHTML = AppView.renderContact(AppModel);
        this._bindContactEvents();
        break;
      default:
        pageEl.innerHTML = AppView.renderHome(AppModel);
    }

    // Update active nav link
    document.querySelectorAll('[data-nav]').forEach(el => el.classList.remove('active'));
    const activeNav = document.getElementById('nav-' + name);
    if (activeNav) activeNav.classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Push to history
    if (pushHistory) {
      history.pushState({ page: name }, '', `#${name}`);
    }

    // Close mobile menu if open
    this._closeMobileMenu();
  },

  /**
   * Toggle mobile hamburger menu
   */
  toggleMobileMenu() {
    const links = document.querySelector('.nav-links');
    if (!links) return;
    const isOpen = links.classList.contains('mobile-open');
    if (isOpen) {
      this._closeMobileMenu();
    } else {
      links.classList.add('mobile-open');
      links.style.cssText = 'display:flex; flex-direction:column; position:fixed; top:70px; left:0; right:0; background:rgba(13,27,42,0.98); padding:24px; gap:20px; z-index:99;';
    }
  },

  _closeMobileMenu() {
    const links = document.querySelector('.nav-links');
    if (!links) return;
    links.classList.remove('mobile-open');
    if (window.innerWidth <= 768) {
      links.style.cssText = 'display:none;';
    } else {
      links.style.cssText = '';
    }
  },

  /**
   * Bind contact page event listeners (called after contact view is rendered)
   */
  _bindContactEvents() {
    // WhatsApp direct button
    const waBtn = document.getElementById('waDirectBtn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const msg = encodeURIComponent('Halo PT Gabriel Sukses Mandiri, saya ingin menanyakan penawaran material untuk proyek kami.');
        window.open(`https://wa.me/${AppModel.company.whatsapp}?text=${msg}`, '_blank');
      });
    }

    // Submit form button
    const submitBtn = document.getElementById('submitFormBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => this._submitForm());
    }

    // Reset form button
    const resetBtn = document.getElementById('resetFormBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this._resetForm());
    }
  },

  /**
   * Validate and submit the contact form → open WhatsApp
   */
  _submitForm() {
    const name     = document.getElementById('f_name')?.value.trim();
    const company  = document.getElementById('f_company')?.value.trim();
    const phone    = document.getElementById('f_phone')?.value.trim();
    const category = document.getElementById('f_category')?.value;
    const msg      = document.getElementById('f_msg')?.value.trim();

    if (!name || !company || !phone || !category) {
      alert('Mohon lengkapi field yang wajib diisi (*)');
      return;
    }

    // Show success state
    const formEl    = document.getElementById('contactForm');
    const successEl = document.getElementById('formSuccess');
    if (formEl) formEl.style.display = 'none';
    if (successEl) successEl.style.display = 'block';

    // Build WhatsApp message
    const waMsg = `Halo PT Gabriel Sukses Mandiri, saya ${name} dari ${company}. Saya ingin menanyakan penawaran untuk kategori: ${category}.${msg ? ' Detail kebutuhan: ' + msg : ''}`;
    setTimeout(() => {
      window.open(`https://wa.me/${AppModel.company.whatsapp}?text=${encodeURIComponent(waMsg)}`, '_blank');
    }, 500);
  },

  /**
   * Reset form to initial state
   */
  _resetForm() {
    ['f_name','f_company','f_phone','f_email','f_category','f_msg'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const formEl    = document.getElementById('contactForm');
    const successEl = document.getElementById('formSuccess');
    if (formEl) formEl.style.display = '';
    if (successEl) successEl.style.display = 'none';
  }
};

// ─── INIT ON DOM READY ───
document.addEventListener('DOMContentLoaded', () => {
  // Handle direct URL with hash on load
  const hash = window.location.hash.replace('#', '');
  const validPages = ['home','about','products','portfolio','contact'];
  const startPage = validPages.includes(hash) ? hash : 'home';

  AppController.init();

  // Navigate to hash page if needed
  if (startPage !== 'home') {
    AppController.showPage(startPage, false);
  }
});
