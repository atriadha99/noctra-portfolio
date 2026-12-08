export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'engineering' | 'operations';
  description: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    period: '2024 — 2025',
    role: 'Front-End Developer',
    organization: 'E-Commerce Platform & Studio Projects',
    location: 'Bandung / Remote',
    type: 'engineering',
    description: 'Mengembangkan arsitektur antarmuka aplikasi web komersial dan sistem dashboard operasional dengan fokus pada performa, desain komponen modular, dan integrasi API skala produksi.',
    highlights: [
      'Implementasi antarmuka performa tinggi dengan React.js, Next.js, dan Tailwind CSS',
      'Integrasi autentikasi, basis data Supabase PostgreSQL, dan sistem state interaktif',
      'Optimasi responsive layout dan alur pengalaman pengguna pada aplikasi web'
    ]
  },
  {
    period: 'Nov 2020 — Nov 2021',
    role: 'Barista (Full-time)',
    organization: 'Sejava Koffie',
    location: 'Bandung, Indonesia',
    type: 'operations',
    description: 'Menjalankan operasional bar kopi harian, konsistensi ekstraksi, dan pelayanan pelanggan di lingkungan kafe yang sibuk.',
    highlights: [
      'Kalibrasi espresso dan standar seduh manual sesuai SOP kafe',
      'Pelayanan pelanggan dan koordinasi alur kerja di jam ramai',
      'Penjagaan kebersihan area kerja dan kerapian mise-en-place'
    ]
  },
  {
    period: 'Mar 2022 — Sep 2022',
    role: 'Barista (Full-time)',
    organization: 'Ideologi Kopi',
    location: 'Bandung, Indonesia',
    type: 'operations',
    description: 'Mendalami teknik ekstraksi dan disiplin operasional bar pada konsep specialty coffee.',
    highlights: [
      'Pengendalian variabel seduh manual (rasio, grind, waktu) untuk konsistensi rasa',
      'Manajemen ritme pesanan dan pelayanan pelanggan di jam sibuk',
      'Koordinasi operasional bar dengan tim saat shift'
    ]
  },
  {
    period: 'Okt 2022 — Mei 2023',
    role: 'Barista (Full-time)',
    organization: 'Djaman Coffee',
    location: 'Bandung, Indonesia',
    type: 'operations',
    description: 'Menangani operasional bar espresso harian, transaksi, dan kerapian stok bahan bar.',
    highlights: [
      'Operasional espresso dan pendampingan menu minuman harian',
      'Pencatatan transaksi dan kerapian stok bahan bar',
      'Pelayanan pelanggan yang ramah dan responsif'
    ]
  },
  {
    period: 'Jun 2023 — Mar 2024',
    role: 'Barista (Part-time)',
    organization: 'Ayya Coffee and Eatery',
    location: 'Bandung, Indonesia',
    type: 'operations',
    description: 'Mendukung operasional workstation minuman dan ritme layanan bersama tim dapur/service.',
    highlights: [
      'Penyiapan mise-en-place dan kebersihan stasiun kerja',
      'Kolaborasi dengan tim untuk menjaga kelancaran layanan',
      'Pelayanan pelanggan di jam operasional yang padat'
    ]
  }
];

export const educationData = [
  {
    institution: 'Universitas Pamulang',
    degree: 'Bachelor of Informatics Engineering (S1 Teknik Informatika)',
    period: '2023 — Present',
    status: 'Active Student',
    gpa: '3.26 / 4.00',
    notes: 'Fokus studi: Software Engineering, Data Structures, Web Systems, Database Architecture. Perkiraan lulus: Agustus 2027 (masih kuliah Senin–Rabu sesuai jadwal).'
  },
  {
    institution: 'SMK Negeri 12 Bandung',
    degree: 'Aircraft Structure Construction (Konstruksi Rangka Pesawat Udara)',
    period: 'Graduated 2017',
    status: 'Vocational Diploma',
    gpa: null,
    notes: 'Pendidikan vokasi dengan standar ketelitian struktural, prosedur keselamatan, dan disiplin kerja yang terukur.'
  }
];
