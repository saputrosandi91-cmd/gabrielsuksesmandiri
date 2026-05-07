/**
 * ═══════════════════════════════════════════
 * PT Gabriel Sukses Mandiri — View Layer
 * MVC Architecture | view.js
 * ═══════════════════════════════════════════
 */

const AppView = {

  /* ─── NAV ─── */
  renderNav(navItems, company) {
    return `
    <nav id="mainNav">
      <div class="nav-logo" data-nav="home">${company.shortName.split(' ')[0]}<span> ${company.shortName.split(' ').slice(1).join(' ')}</span></div>
      <div class="nav-links">
        ${navItems.map(n => `
          <a data-nav="${n.id}" id="nav-${n.id}" class="${n.id === 'home' ? 'active' : ''}${n.cta ? ' nav-cta' : ''}">${n.label}</a>
        `).join('')}
      </div>
      <div class="hamburger" id="hamburgerBtn">
        <span></span><span></span><span></span>
      </div>
    </nav>`;
  },

  /* ─── FOOTER (shared) ─── */
  renderFooter(company, navItems) {
    return `
    <footer>
      <div class="footer-grid">
        <div>
          <div class="footer-brand">${company.shortName.split(' ')[0]}<span> ${company.shortName.split(' ').slice(1).join(' ')}</span></div>
          <p class="footer-tagline">${company.description}</p>
        </div>
        <div>
          <div class="footer-nav-title">Navigasi</div>
          ${navItems.map(n => `<a class="footer-nav-link" data-nav="${n.id}">${n.label}</a>`).join('')}
        </div>
        <div>
          <div class="footer-nav-title">Kontak</div>
          <a class="footer-nav-link">${company.phone}</a>
          <a class="footer-nav-link">${company.email}</a>
          <a class="footer-nav-link" style="line-height:1.5">${company.address.street},<br>${company.address.city}</a>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-copy">${company.copyright}</div>
      </div>
    </footer>`;
  },

  /* ─── HOME PAGE ─── */
  renderHome(data) {
    return `
    <section class="hero">
      <div class="hero-grid-bg"></div>
      <div class="hero-accent-line"></div>
      <div class="hero-badge">
        <div class="hero-badge-dot"></div>
        <span>${data.company.tagline}</span>
      </div>
      <h1 class="hero-headline">MATERIAL<br><em>TEPAT.</em><br>PROYEK<br>LANCAR.</h1>
      <p class="hero-sub">Kami hadir sebagai mitra pengadaan material konstruksi yang handal — dari Pipa PVC hingga Baja Ringan — dengan standar SNI, armada pengiriman mandiri, dan harga yang kompetitif untuk semua skala proyek.</p>
      <div class="hero-actions">
        <button class="btn-primary" data-nav="contact">Minta Penawaran Sekarang</button>
        <button class="btn-outline" data-nav="products">Lihat Produk Kami</button>
      </div>
      <div class="hero-stats">
        ${data.stats.map(s => `
          <div class="stat">
            <div class="stat-num">${s.num}</div>
            <div class="stat-label">${s.label}</div>
          </div>`).join('')}
      </div>
    </section>

    <section class="section section-dark">
      <div class="section-label">Apa Yang Kami Sediakan</div>
      <h2 class="section-title">Solusi pengadaan material, satu pintu.</h2>
      <div class="gold-line"></div>
      <p class="section-body">Dari awal hingga akhir proyek — kami siap memenuhi kebutuhan material infrastruktur dan konstruksi Anda, tepat waktu dan sesuai spesifikasi teknis yang dibutuhkan.</p>
      <div class="services-grid">
        ${data.services.map(s => `
          <div class="service-card">
            <div class="service-num">${s.num}</div>
            <div class="service-icon">${s.icon}</div>
            <div class="service-title">${s.title}</div>
            <div class="service-desc">${s.desc}</div>
          </div>`).join('')}
      </div>
    </section>

    <div class="highlight-strip">
      <div class="hs-text">Siap mendukung proyek pemerintah &amp; swasta. Legalitas lengkap, kualitas terjamin.</div>
      <button class="hs-btn" data-nav="contact">Konsultasikan Kebutuhan Anda →</button>
    </div>

    <section class="section section-light">
      <div class="section-label">Mengapa PT Gabriel Sukses Mandiri</div>
      <h2 class="section-title" style="color: var(--navy)">Tiga alasan kontraktor terpercaya memilih kami.</h2>
      <div class="gold-line" style="background: var(--navy); opacity: 0.2"></div>
      <div style="display: grid; grid-template-columns: repeat(3,1fr); gap: 32px; margin-top: 48px;">
        ${data.whyUs.map(w => `
          <div style="padding: 36px; background: var(--white); border: 1px solid rgba(13,27,42,0.08);">
            <div style="font-family:'Bebas Neue',sans-serif; font-size:3rem; color:var(--navy); opacity:0.12; line-height:1">${w.num}</div>
            <div style="font-weight:600; color:var(--navy); margin-bottom:10px; margin-top:8px">${w.title}</div>
            <div style="font-size:0.87rem; color:var(--gray); line-height:1.7">${w.desc}</div>
          </div>`).join('')}
      </div>
    </section>

    ${this.renderFooter(data.company, data.navigation)}`;
  },

  /* ─── ABOUT PAGE ─── */
  renderAbout(data) {
    return `
    <div class="page-top"></div>
    <section class="section section-dark" style="padding-top:80px">
      <div class="section-label">Tentang Perusahaan</div>
      <h1 class="section-title">Dibangun di atas kepercayaan dan komitmen.</h1>
      <div class="gold-line"></div>
      <div class="about-grid">
        <div>
          <div class="about-visual">
            <div class="about-quote">"Kami bukan sekadar menyuplai material — kami memastikan proyek Anda berjalan tanpa hambatan dari sisi pengadaan."</div>
            <div class="about-quote-author">— Manajemen PT Gabriel Sukses Mandiri</div>
          </div>
          <div class="legal-grid" style="margin-top:24px">
            ${data.legalDocs.map(l => `
              <div class="legal-card">
                <div class="legal-icon">${l.icon}</div>
                <div class="legal-title">${l.title}</div>
                <div class="legal-desc">${l.desc}</div>
              </div>`).join('')}
          </div>
        </div>
        <div>
          <p class="section-body" style="margin-top:0">PT Gabriel Sukses Mandiri adalah perusahaan General Supplier yang berfokus pada pengadaan material konstruksi dan infrastruktur. Berdiri sejak 2024, kami beroperasi dari Jakarta Utara dan melayani kontraktor serta instansi pemerintah di seluruh wilayah DKI Jakarta dan sekitarnya.</p>
          <p class="section-body" style="margin-top:20px">Dengan tim yang berpengalaman di bidang logistik dan konstruksi, kami memahami betapa krusialnya ketersediaan material yang tepat waktu dalam setiap fase pembangunan. Itulah mengapa kami investasikan dalam armada pengiriman mandiri dan jaringan pemasok terpercaya.</p>
          <div class="values-list">
            ${data.aboutValues.map((v, i) => `
              <div class="value-item">
                <div class="value-num">0${i+1}</div>
                <div>
                  <div class="value-title">${v.title}</div>
                  <div class="value-desc">${v.desc}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-mid">
      <div class="section-label">Visi &amp; Misi</div>
      <h2 class="section-title">Landasan arah dan tujuan kami.</h2>
      <div class="vm-grid">
        <div class="vm-card vm-card-vision">
          <div class="vm-card-eyebrow">VISI</div>
          <div class="vm-card-text">${data.vision}</div>
        </div>
        <div class="vm-card vm-card-mission">
          <div class="vm-card-eyebrow">MISI</div>
          <ul class="vm-mission-list">
            ${data.missions.map(m => `<li>${m}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    ${this.renderFooter(data.company, data.navigation)}`;
  },

  /* ─── PRODUCTS PAGE ─── */
  renderProducts(data) {
    const renderTags = tags => tags.map(t =>
      typeof t === 'object' && t.sni
        ? `<span class="tag tag-sni">${t.text}</span>`
        : `<span class="tag">${t}</span>`
    ).join('');

    return `
    <div class="page-top"></div>
    <section class="section section-dark" style="padding-top:80px">
      <div class="section-label">Katalog Produk</div>
      <h1 class="section-title" style="font-family:'Bebas Neue',sans-serif; font-size:clamp(2.5rem,5vw,4.5rem); letter-spacing:0.02em; max-width:100%">MATERIAL<br>BERKUALITAS,<br><span style="color:var(--accent)">SATU SUMBER.</span></h1>
      <p class="section-body" style="margin-top:20px; max-width:600px">Kami menyediakan rangkaian material konstruksi terlengkap dari satu sumber. Setiap produk dipilih ketat dari produsen terpercaya dan memenuhi standar nasional Indonesia (SNI) — karena kualitas bukan negosiasi.</p>
    </section>

    <section class="section section-light">
      <div class="products-grid">
        ${data.products.map(p => `
          <div class="product-card">
            <div class="product-card-label">${p.label}</div>
            <div class="product-card-title">${p.title}</div>
            <div class="product-card-desc">${p.desc}</div>
            <div class="product-tags">${renderTags(p.tags)}</div>
          </div>`).join('')}

        <div class="product-card product-card-wide">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:40px">
            ${data.productWide.map(p => `
              <div>
                <div class="product-card-label">${p.label}</div>
                <div class="product-card-title">${p.title}</div>
                <div class="product-card-desc">${p.desc}</div>
                <div class="product-tags">${renderTags(p.tags)}</div>
              </div>`).join('')}
          </div>
        </div>
      </div>

      <div style="background:var(--navy); padding:48px; margin-top:32px; display:flex; align-items:center; justify-content:space-between; gap:24px; flex-wrap:wrap;">
        <div>
          <div style="font-family:'DM Serif Display',serif; font-size:1.4rem; color:var(--white); margin-bottom:8px">Butuh spesifikasi tertentu atau volume besar?</div>
          <div style="font-size:0.87rem; color:rgba(245,243,238,0.45)">Tim kami siap membantu Anda menemukan produk yang tepat dan menyiapkan penawaran terbaik.</div>
        </div>
        <button class="btn-primary" data-nav="contact">Minta Penawaran Harga →</button>
      </div>
    </section>

    ${this.renderFooter(data.company, data.navigation)}`;
  },

  /* ─── PORTFOLIO PAGE ─── */
  renderPortfolio(data) {
    return `
    <div class="page-top"></div>
    <section class="section section-dark" style="padding-top:80px">
      <div class="section-label">Portofolio &amp; Rekam Jejak</div>
      <h1 class="section-title" style="font-family:'Bebas Neue',sans-serif; font-size:clamp(2.5rem,5vw,4.5rem); letter-spacing:0.02em; max-width:100%">REKAM JEJAK<br>YANG BERBICARA<br><span style="color:var(--accent)">SENDIRI.</span></h1>

      <div class="portfolio-stats">
        ${data.portfolioStats.map(s => `
          <div class="pstat">
            <div class="pstat-num">${s.num}</div>
            <div class="pstat-label">${s.label}</div>
          </div>`).join('')}
      </div>

      <div class="project-types">
        ${data.projectTypes.map(p => `
          <div class="project-card">
            <div class="project-card-badge">${p.badge}</div>
            <div class="project-card-title">${p.title}</div>
            <div class="project-card-desc">${p.desc}</div>
          </div>`).join('')}
      </div>

      <div class="clients-section">
        <div class="clients-title">Sebagian Mitra &amp; Klien Yang Telah Kami Layani</div>
        <div class="clients-grid">
          ${data.clients.map(c => `<div class="client-item">${c}</div>`).join('')}
        </div>
      </div>
    </section>

    <div class="highlight-strip">
      <div class="hs-text">Jadilah bagian dari daftar mitra konstruksi terpercaya kami.</div>
      <button class="hs-btn" data-nav="contact">Mulai Kerjasama →</button>
    </div>

    ${this.renderFooter(data.company, data.navigation)}`;
  },

  /* ─── CONTACT PAGE ─── */
  renderContact(data) {
    const { company } = data;
    const waDefaultMsg = encodeURIComponent(`Halo PT Gabriel Sukses Mandiri, saya ingin menanyakan penawaran material untuk proyek kami.`);

    return `
    <div class="page-top"></div>
    <section class="section section-dark" style="padding-top:80px">
      <div class="section-label">Hubungi Kami</div>
      <h1 class="section-title" style="font-family:'Bebas Neue',sans-serif; font-size:clamp(2.5rem,5vw,4.5rem); letter-spacing:0.02em; max-width:100%">SIAP MEMBANTU<br>PROYEK<br><span style="color:var(--accent)">ANDA.</span></h1>

      <div class="contact-layout" style="margin-top:60px">
        <div>
          <div class="contact-info">
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div>
                <div class="contact-item-label">Alamat Kantor</div>
                <div class="contact-item-value">${company.address.street}<br>${company.address.kelurahan}<br>${company.address.city}</div>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📱</div>
              <div>
                <div class="contact-item-label">WhatsApp / Telepon</div>
                <div class="contact-item-value">${company.phone}</div>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">✉️</div>
              <div>
                <div class="contact-item-label">Email</div>
                <div class="contact-item-value">${company.email}</div>
              </div>
            </div>
          </div>

          <button class="whatsapp-cta" id="waDirectBtn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Chat WhatsApp Sekarang
          </button>
        </div>

        <div>
          <div style="background:rgba(255,255,255,0.03); border:1px solid var(--border); padding:40px">
            <div style="font-family:'DM Serif Display',serif; font-size:1.3rem; color:var(--white); margin-bottom:8px">Form Permintaan Penawaran</div>
            <div style="font-size:0.82rem; color:rgba(245,243,238,0.35); margin-bottom:32px">Isi formulir di bawah ini dan tim kami akan menghubungi Anda sesegera mungkin.</div>

            <div class="contact-form" id="contactForm">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Nama Lengkap *</label>
                  <input type="text" class="form-input" placeholder="Nama Anda" id="f_name">
                </div>
                <div class="form-group">
                  <label class="form-label">Nama Perusahaan *</label>
                  <input type="text" class="form-input" placeholder="PT / CV / Instansi" id="f_company">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Nomor WhatsApp *</label>
                  <input type="text" class="form-input" placeholder="08xx xxxx xxxx" id="f_phone">
                </div>
                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-input" placeholder="email@perusahaan.com" id="f_email">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Kategori Material Yang Dibutuhkan *</label>
                <select class="form-select" id="f_category">
                  <option value="">— Pilih Kategori —</option>
                  ${data.categoryOptions.map(o => `<option>${o}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Deskripsi Kebutuhan &amp; Estimasi Volume</label>
                <textarea class="form-textarea" placeholder="Contoh: Pipa PVC AW diameter 4 inch sebanyak 200 batang untuk proyek drainase di Jakarta Selatan..." id="f_msg"></textarea>
              </div>
              <button class="btn-primary" style="width:100%; padding:16px; font-size:0.85rem" id="submitFormBtn">
                Kirim Permintaan Penawaran →
              </button>
              <p style="font-size:0.75rem; color:rgba(245,243,238,0.25); text-align:center; margin-top:8px">Atau langsung hubungi kami via WhatsApp untuk respons lebih cepat</p>
            </div>

            <div id="formSuccess" style="display:none; text-align:center; padding:40px 20px">
              <div style="font-size:3rem; margin-bottom:16px">✅</div>
              <div style="font-family:'DM Serif Display',serif; font-size:1.3rem; color:var(--white); margin-bottom:10px">Permintaan Terkirim!</div>
              <div style="font-size:0.87rem; color:rgba(245,243,238,0.45); line-height:1.7">Terima kasih. Tim kami akan menghubungi Anda melalui WhatsApp atau Email secepatnya untuk mendiskusikan kebutuhan proyek Anda.</div>
              <button class="btn-primary" style="margin-top:24px" id="resetFormBtn">Kirim Permintaan Lain</button>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:var(--border); margin-top:16px; border:1px solid var(--border);">
            <div style="background:var(--navy-mid); padding:20px 16px; text-align:center">
              <div style="font-size:1.4rem; margin-bottom:6px">⚡</div>
              <div style="font-size:0.72rem; color:rgba(245,243,238,0.45); letter-spacing:0.06em">Respons Cepat</div>
            </div>
            <div style="background:var(--navy-mid); padding:20px 16px; text-align:center">
              <div style="font-size:1.4rem; margin-bottom:6px">🏆</div>
              <div style="font-size:0.72rem; color:rgba(245,243,238,0.45); letter-spacing:0.06em">Kualitas SNI</div>
            </div>
            <div style="background:var(--navy-mid); padding:20px 16px; text-align:center">
              <div style="font-size:1.4rem; margin-bottom:6px">📦</div>
              <div style="font-size:0.72rem; color:rgba(245,243,238,0.45); letter-spacing:0.06em">Tepat Waktu</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${this.renderFooter(data.company, data.navigation)}`;
  }
};
