/* ==========================================================================
   DATA MASTER WORKSHOP DESAIN GRAFIS (ARRAY OF OBJECTS & OBJECTS)
   Konsep JS: Object, Array of Objects, Constants
   ========================================================================== */

const WORKSHOPS_DATA = [
  {
    id: "WS-01",
    title: "UI/UX Design System & Glassmorphism Mastery",
    category: "UI/UX Design",
    level: "Intermediate",
    day: "Hari 1 - Sabtu, 19 Des 2026",
    time: "09:00 - 12:00 WIB",
    room: "Lab Kreatif A (Lt. 2)",
    mentor: "Nadia Putri, S.Ds. (Lead Product Designer)",
    price: 150000,
    totalQuota: 30,
    bannerGradient: "linear-gradient(135deg, rgba(255,77,109,0.55), rgba(255,158,0,0.45))",
    description: "Merancang sistem komponen antarmuka modern berbasis Figma Auto-Layout, tokens warna prismatik, dan efek kaca translusen.",
    syllabus: [
      "Fundamental Visual Hierarchy & Glassmorphism",
      "Membangun Color Tokens & Responsive Grid di Figma",
      "Interactive Prototyping & Micro-Interactions",
      "Studi Kasus: Redesign Aplikasi Ticketing Modern"
    ]
  },
  {
    id: "WS-02",
    title: "Brand Identity & Logo Geometry Workshop",
    category: "Branding & Logo",
    level: "Beginner - Intermediate",
    day: "Hari 1 - Sabtu, 19 Des 2026",
    time: "13:30 - 16:30 WIB",
    room: "Aula Utama Chroma Hall",
    mentor: "Raka Mahendra (Brand Strategist & Art Director)",
    price: 135000,
    totalQuota: 35,
    bannerGradient: "linear-gradient(135deg, rgba(255,230,0,0.45), rgba(0,245,155,0.45))",
    description: "Teknik menyusun filosofi merek, konstruksi grid logo berbasis rasio emas, dan penyusunan Brand Guidelines profesional.",
    syllabus: [
      "Riset Karakter Merek & Moodboard Eksploratif",
      "Konstruksi Vector & Golden Ratio Grid di Illustrator",
      "Pemilihan Palet Warna & Tipografi Identitas",
      "Finalisasi Brand Book Siap Presentasi Klien"
    ]
  },
  {
    id: "WS-03",
    title: "3D Abstract Illustration & Rainbow Shader",
    category: "3D & Motion",
    level: "Intermediate",
    day: "Hari 2 - Minggu, 20 Des 2026",
    time: "09:00 - 12:30 WIB",
    room: "Studio Multimedia B",
    mentor: "Dimas Prakoso (3D Visual Artist)",
    price: 185000,
    totalQuota: 25,
    bannerGradient: "linear-gradient(135deg, rgba(0,245,155,0.48), rgba(0,210,255,0.52))",
    description: "Membuat objek 3D iridescent, kaca refraktif, dan pencahayaan studio pelangi untuk kebutuhan hero banner web dan poster.",
    syllabus: [
      "Modeling Bentuk Geometris & Organik di Blender",
      "Material Glass, Dispersion & Iridescent Shader",
      "Three-Point Rainbow Lighting Setup",
      "Rendering Resolusi Tinggi & Post-Processing"
    ]
  },
  {
    id: "WS-04",
    title: "Editorial Typography & Poster Design Lab",
    category: "Typography & Print",
    level: "All Levels",
    day: "Hari 2 - Minggu, 20 Des 2026",
    time: "13:30 - 16:00 WIB",
    room: "Lab Kreatif A (Lt. 2)",
    mentor: "Salsa Kirana, M.Sn. (Dosen & Typographer)",
    price: 120000,
    totalQuota: 30,
    bannerGradient: "linear-gradient(135deg, rgba(0,210,255,0.5), rgba(67,97,238,0.55))",
    description: "Eksplorasi pairing huruf ekspresif, tata letak Swiss Grid, serta persiapan file cetak CMYK & finishing spot UV.",
    syllabus: [
      "Anatomi Huruf & Psikologi Tipografi",
      "Komposisi Modular Grid untuk Poster Acara",
      "Eksperimen Distorsi Tipe & Tekstur Kertas",
      "Pre-Press Checklist untuk Percetakan Profesional"
    ]
  },
  {
    id: "WS-05",
    title: "Motion Graphics untuk Social Media Campaign",
    category: "3D & Motion",
    level: "Beginner",
    day: "Hari 3 - Senin, 21 Des 2026",
    time: "09:30 - 12:30 WIB",
    room: "Studio Multimedia B",
    mentor: "Fajar Nugroho (Motion Designer)",
    price: 160000,
    totalQuota: 28,
    bannerGradient: "linear-gradient(135deg, rgba(67,97,238,0.52), rgba(181,23,158,0.55))",
    description: "Menghidupkan aset desain grafis statis menjadi animasi transisi dinamis untuk Instagram Reels, TikTok, dan bumper video.",
    syllabus: [
      "12 Prinsip Animasi dalam Desain Grafis",
      "Keyframe Interpolation & Graph Editor",
      "Kinetic Typography & Transisi Halus",
      "Export Optimal untuk Platform Digital"
    ]
  },
  {
    id: "WS-06",
    title: "Packaging Design & Mockup Realistis",
    category: "Typography & Print",
    level: "Intermediate",
    day: "Hari 3 - Senin, 21 Des 2026",
    time: "13:30 - 16:30 WIB",
    room: "Aula Utama Chroma Hall",
    mentor: "Clarissa Wijaya (Packaging Specialist)",
    price: 145000,
    totalQuota: 32,
    bannerGradient: "linear-gradient(135deg, rgba(181,23,158,0.55), rgba(255,77,109,0.52))",
    description: "Merancang struktur kemasan produk (dieline), hierarki informasi label, hingga visualisasi mockup 3D siap jual.",
    syllabus: [
      "Membuat Pola Dieline Kemasan Lipat & Botol",
      "Regulasi Label Produk & Daya Tarik Rak",
      "Penerapan Smart Object Mockup Realistis",
      "Simulasi Biaya Produksi Kemasan UMKM"
    ]
  }
];

// Object Daftar Kode Promo Aktif
const PROMO_CODES = {
  UNPAM2026: { discountPercent: 20, label: "Diskon Mahasiswa UNPAM 20%" },
  RAINBOW15: { discountPercent: 15, label: "Promo Chroma Rainbow 15%" },
  DESAIN10:  { discountPercent: 10, label: "Voucher Komunitas Desain 10%" }
};
