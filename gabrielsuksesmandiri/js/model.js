/**
 * ═══════════════════════════════════════════
 * PT Gabriel Sukses Mandiri — Data Model
 * MVC Architecture | model.js
 * ═══════════════════════════════════════════
 */

const AppModel = {
  company: {
    name: 'PT Gabriel Sukses Mandiri',
    shortName: 'Gabriel Sukses Mandiri',
    tagline: 'General Supplier · Jakarta · Est. 2024',
    description: 'General Supplier material infrastruktur dan konstruksi. Mitra terpercaya untuk proyek pemerintah dan swasta di Jakarta.',
    phone: '0812 2433 1355',
    whatsapp: '6281224331355',
    email: 'gabrielsuksesmandiri@gmail.com',
    address: {
      street: 'Jl. Ancol Selatan RT 06 RW 02 No. 1',
      kelurahan: 'Kel. Sunter Agung, Kec. Tanjung Priok',
      city: 'Jakarta Utara'
    },
    copyright: '© 2025 PT Gabriel Sukses Mandiri. All Rights Reserved.'
  },

  stats: [
    { num: '100+', label: 'Pengiriman Selesai' },
    { num: '22+',  label: 'Mitra Kontraktor Aktif' },
    { num: '2',    label: 'Spesialisasi Proyek Utama' },
    { num: 'SNI',  label: 'Standar Kualitas Produk' }
  ],

  services: [
    { num: '01', icon: '🔩', title: 'Pipa PVC & HDPE',           desc: 'Semua ukuran dan merek terpercaya. Cocok untuk proyek drainase, sanitasi, dan perpipaan infrastruktur skala besar.' },
    { num: '02', icon: '🏗️', title: 'Baja Ringan & Atap',        desc: 'Spandek, Bondex, Zincalume — material ringan, kuat, dan tahan lama untuk kebutuhan struktur atap bangunan.' },
    { num: '03', icon: '⚙️', title: 'Besi Beton & Wiremesh',     desc: 'Tersedia dalam semua ukuran. Berstandar SNI untuk memastikan kekuatan struktur beton Anda terpenuhi secara optimal.' },
    { num: '04', icon: '🧱', title: 'Material Pendukung Beton',   desc: 'Produk Sika, Compriband, Plastik Cor, dan Aspal Sealant — solusi lengkap untuk pekerjaan beton berkualitas tinggi.' },
    { num: '05', icon: '🦺', title: 'APD & Alat Safety',          desc: 'Perlengkapan keselamatan kerja dan alat proyek yang memenuhi standar K3 nasional untuk keamanan tim Anda di lapangan.' },
    { num: '06', icon: '🚛', title: 'Pengiriman Armada Mandiri',  desc: 'Armada pengiriman terorganisir ke seluruh wilayah Jakarta dan sekitarnya. Tepat waktu bukan janji — itu komitmen kami.' }
  ],

  whyUs: [
    {
      num: '01',
      title: 'Kualitas Tanpa Kompromi',
      desc: 'Setiap produk bersumber dari produsen terpercaya dan terverifikasi SNI. Anda tidak perlu mempertanyakan kualitas — kami sudah melakukannya untuk Anda.'
    },
    {
      num: '02',
      title: 'Pengiriman Tepat Waktu',
      desc: 'Dengan armada pengiriman sendiri, kami mengontrol penuh jadwal logistik. Keterlambatan material bukan lagi alasan terhambatnya progres proyek Anda.'
    },
    {
      num: '03',
      title: 'Harga Kompetitif & Transparan',
      desc: 'Tidak ada biaya tersembunyi. Penawaran harga kami jelas, kompetitif, dan disesuaikan dengan volume dan kebutuhan spesifik proyek Anda.'
    }
  ],

  aboutValues: [
    { title: 'Integritas',    desc: 'Setiap transaksi dilandasi kejujuran dan tanggung jawab penuh terhadap komitmen yang diberikan kepada klien.' },
    { title: 'Keandalan',     desc: 'Proyek Anda adalah prioritas kami. Jadwal pengiriman yang kami sepakati adalah janji yang kami pegang.' },
    { title: 'Kemitraan',     desc: 'Kami bukan sekadar vendor — kami adalah mitra strategis yang turut peduli terhadap keberhasilan proyek Anda.' }
  ],

  vision: 'Menjadi mitra pengadaan material konstruksi terpercaya dan terdepan di Jakarta, yang dikenal atas kualitas produk, keandalan pengiriman, dan integritas bisnis yang tidak pernah dikompromikan.',

  missions: [
    'Menyediakan material konstruksi berkualitas SNI dari sumber-sumber terpercaya.',
    'Memastikan ketepatan waktu pengiriman dengan armada dan sistem logistik mandiri.',
    'Membangun hubungan kemitraan jangka panjang yang saling menguntungkan.',
    'Mendukung kelancaran proyek pemerintah maupun swasta dengan solusi pengadaan terpadu.',
    'Terus berkembang dan berinovasi dalam layanan demi kepuasan pelanggan.'
  ],

  products: [
    {
      label: 'Kategori 01',
      title: 'Pipa PVC & Fitting',
      desc: 'Solusi perpipaan lengkap untuk proyek drainase, sanitasi, dan distribusi air. Tersedia dalam semua ukuran dan merek terkemuka dengan kualitas yang konsisten di setiap batch pengiriman.',
      tags: [{ sni: true, text: '✓ SNI' }, 'Pipa PVC AW', 'Fitting PVC', 'Semua Ukuran', 'Semua Merek']
    },
    {
      label: 'Kategori 02',
      title: 'Pipa HDPE & Fitting',
      desc: 'Material perpipaan berteknologi tinggi untuk aplikasi bertekanan tinggi dan penggunaan jangka panjang. Fleksibel, tahan korosi, dan ideal untuk infrastruktur air bersih maupun gas.',
      tags: [{ sni: true, text: '✓ SNI' }, 'Pipa HDPE', 'Fitting HDPE', 'Semua Ukuran', 'Semua Merek']
    },
    {
      label: 'Kategori 03',
      title: 'Baja Ringan & Atap',
      desc: 'Struktur atap yang kuat, ringan, dan efisien. Pilihan material terbaik untuk konstruksi bangunan modern yang membutuhkan perpaduan kekuatan struktural dengan kemudahan pemasangan.',
      tags: [{ sni: true, text: '✓ SNI' }, 'Spandek', 'Bondex', 'Atap Zincalume']
    },
    {
      label: 'Kategori 04',
      title: 'Besi Beton & Wiremesh',
      desc: 'Fondasi kekuatan struktur beton Anda. Tersedia dalam semua ukuran sesuai kebutuhan desain struktural — dari proyek perumahan hingga infrastruktur publik skala besar.',
      tags: [{ sni: true, text: '✓ SNI' }, 'Besi Beton', 'Wiremesh', 'Semua Ukuran']
    }
  ],

  productWide: [
    {
      label: 'Kategori 05',
      title: 'Material Pendukung Beton',
      desc: 'Produk admixture dan bonding agent dari merek Sika kelas dunia, serta material pendukung pekerjaan beton lainnya — untuk hasil pengecoran yang presisi dan tahan lama.',
      tags: ['Produk Sika', 'Compriband', 'Plastik Cor', 'Aspal Sealant']
    },
    {
      label: 'Kategori 06',
      title: 'APD & Peralatan Proyek',
      desc: 'Keselamatan adalah prioritas di setiap lokasi konstruksi. Kami menyediakan APD lengkap dan alat-alat proyek berperforma tinggi untuk mendukung operasional tim Anda di lapangan.',
      tags: ['APD / Alat Safety', 'Mesin Proyek', 'Concrete Cutter', 'Generator Set']
    }
  ],

  portfolioStats: [
    { num: '100+', label: 'Total Pengiriman Selesai' },
    { num: '22+',  label: 'Mitra Kontraktor Aktif' },
    { num: '2',    label: 'Spesialisasi Proyek Utama' },
    { num: '2024', label: 'Tahun Berdiri' }
  ],

  projectTypes: [
    {
      badge: 'Spesialisasi 01',
      title: 'Proyek Pedestrian Jakarta',
      desc: 'Kami menjadi supplier utama material drainase dan perpipaan untuk berbagai proyek revitalisasi pedestrian di Jakarta. Material pipa PVC & HDPE kami telah terpasang di ratusan titik infrastruktur kota.'
    },
    {
      badge: 'Spesialisasi 02',
      title: 'Proyek Konstruksi Bangunan',
      desc: 'Mulai dari besi beton, wiremesh, baja ringan, hingga material finishing — kami melayani kebutuhan konstruksi bangunan dari skala rumah tinggal hingga gedung komersial dan fasilitas publik.'
    }
  ],

  clients: [
    'PT Jaya Konstruksi Manggala Pratama',
    'PT Adhi Karya (Persero) Tbk',
    'PT PP (Pembangunan Perumahan)',
    'PT Wijaya Karya (Persero)',
    'PT Nusa Raya Cipta',
    'CV Bangun Teknik Indonesia',
    'PT Totalindo Eka Persada',
    'CV Maju Bersama Konstruksi',
    'PT Hutama Karya (Persero)',
    'Dinas PU DKI Jakarta',
    'PT Waskita Karya (Persero)',
    'PT Brantas Abipraya'
  ],

  legalDocs: [
    { icon: '📋', title: 'SIUP / NIB',       desc: 'Nomor Induk Berusaha (NIB) terdaftar dan aktif melalui sistem OSS Republik Indonesia.' },
    { icon: '🏛️', title: 'NPWP Perusahaan',  desc: 'Terdaftar sebagai Wajib Pajak Badan yang aktif dan patuh terhadap kewajiban perpajakan.' },
    { icon: '📁', title: 'Akta Notaris',      desc: 'Pendirian perusahaan yang telah disahkan secara hukum melalui akta notaris resmi.' }
  ],

  categoryOptions: [
    'Pipa PVC & Fitting',
    'Pipa HDPE & Fitting',
    'Baja Ringan & Atap',
    'Besi Beton & Wiremesh',
    'Material Pendukung Beton / Sika',
    'APD & Alat Safety / Mesin Proyek',
    'Kombinasi beberapa kategori'
  ],

  navigation: [
    { id: 'home',      label: 'Beranda',      cta: false },
    { id: 'about',     label: 'Tentang Kami', cta: false },
    { id: 'products',  label: 'Produk',       cta: false },
    { id: 'portfolio', label: 'Portofolio',   cta: false },
    { id: 'contact',   label: 'Minta Penawaran', cta: true }
  ]
};
