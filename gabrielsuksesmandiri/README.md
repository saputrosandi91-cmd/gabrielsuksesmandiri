# PT Gabriel Sukses Mandiri — Website

**General Supplier Konstruksi & Infrastruktur · Jakarta**

## Struktur MVC

```
gabrielsuksesmandiri/
├── index.html          # Entry point (HTML shell)
├── netlify.toml        # Konfigurasi Netlify
├── css/
│   └── styles.css      # Semua styling (View layer - presentasi)
├── js/
│   ├── model.js        # Data & konten perusahaan (Model layer)
│   ├── view.js         # Template rendering functions (View layer)
│   └── controller.js   # Routing, navigasi, form logic (Controller)
└── README.md
```

### Penjelasan MVC

| Layer | File | Tanggung Jawab |
|-------|------|---------------|
| **Model** | `js/model.js` | Semua data: produk, kontak, statistik, klien |
| **View** | `js/view.js` + `css/styles.css` | Render HTML dari data, styling |
| **Controller** | `js/controller.js` | Routing antar halaman, event handling, form submit |

> Untuk mengupdate konten (nama produk, harga, klien, dll) — **hanya edit `model.js`**, tidak perlu menyentuh HTML.

---

## Deploy ke Netlify (Domain Gratis)

### Cara 1: Drag & Drop (Termudah — 2 menit)

1. Buka [app.netlify.com](https://app.netlify.com) → Sign up/Login gratis
2. Klik **"Add new site"** → **"Deploy manually"**
3. Drag & drop **folder `gabrielsuksesmandiri`** ke area upload
4. Netlify otomatis deploy → dapat URL seperti `random-name.netlify.app`
5. Ganti domain: **Site settings → Domain management → Options → Edit site name**
6. Ketik: `gabrielsuksesmandiri` → Save
7. ✅ Website live di: **https://gabrielsuksesmandiri.netlify.app**

### Cara 2: Via GitHub (Recommended untuk update mudah)

1. Upload folder ini ke GitHub repository baru
2. Di Netlify: **"Add new site"** → **"Import an existing project"** → pilih repo
3. Build settings: kosongkan (static site, tidak perlu build command)
4. Deploy → ganti site name ke `gabrielsuksesmandiri`

---

## Update Konten

Edit `js/model.js` untuk mengubah:
- Informasi perusahaan, telepon, email, alamat
- Daftar produk dan deskripsi
- Daftar klien/mitra
- Statistik (jumlah pengiriman, mitra, dll)
- Visi & misi

Setelah edit, upload ulang ke Netlify (drag & drop lagi atau push ke GitHub).

---

*Website ini dibangun dengan arsitektur MVC vanilla JavaScript — tanpa framework, ringan, dan mudah dimodifikasi.*
