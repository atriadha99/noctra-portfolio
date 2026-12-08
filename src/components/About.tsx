'use client';

import React from 'react';
import { Camera, Coffee, Code2, GraduationCap, Sparkles, Zap } from 'lucide-react';
import { useLanguageStore } from '@/store/languageStore';

export default function About() {
  const { t } = useLanguageStore();
  return (
    <section id="about" className="relative z-10 py-10 md:py-14 px-4 sm:px-8 md:px-12 max-w-[1440px] mx-auto border-t border-white/[0.08]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#E50914] mb-2 uppercase font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('PROFIL & FILOSOFI', 'PROFILE & PHILOSOPHY')}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            {t('Di Balik Kode, Lensa', 'Behind the Code, Lens')}
            <br />
            <span className="text-zinc-500">&amp; {t('Mesin Espresso.', 'Espresso Machine.')}</span>
          </h2>
        </div>

        <div className="p-4 rounded-xl bg-[#181818] border border-white/10 font-mono text-xs text-zinc-400 max-w-sm space-y-1">
          <div className="flex items-center justify-between text-white font-bold pb-1 border-b border-white/[0.06]">
            <span>ANDIKA AGUNG TRIADHA</span>
            <span className="text-[#E50914] font-mono">BANDUNG / ID</span>
          </div>
          <p className="text-zinc-300">Front-End Developer</p>
          <p className="text-[11px] text-zinc-500">{t('S1 Teknik Informatika (IPK 3.26/4.00) • SMKN 12 Konstruksi Pesawat', 'B.Eng. Informatics (GPA 3.26/4.00) • SMKN 12 Aircraft Structure')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#181818] border border-white/10 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-blue-400 font-semibold tracking-wider uppercase">
                {t('REKAYASA PERANGKAT LUNAK', 'SOFTWARE ENGINEERING')}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                {t('Front-End Developer', 'Front-End Developer')}
              </h3>
            </div>
            <p className="text-sm md:text-base text-zinc-300 font-light leading-relaxed">
              {t(
                'Saya membangun antarmuka web dan aplikasi yang fokus pada keterbacaan, kinerja, dan pemeliharaan. Beberapa proyek yang ditampilkan di portofolio ini mencakup dashboard operasional, portal layanan publik, dan aplikasi mobile/desktop yang dikembangkan sesuai kebutuhan studi atau proyek.',
                'I build web interfaces and applications with attention to clarity, performance, and maintainability. Featured portfolio work includes operational dashboards, public service portals, and mobile/desktop apps developed for academic or project needs.'
              )}
            </p>
          </div>
          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-2 text-xs font-mono">
            {['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Framer Motion'].map((item) => (
              <span key={item} className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 text-zinc-300">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-amber-400 font-semibold tracking-wider uppercase">
                {t('PENGALAMAN OPERASIONAL', 'OPERATIONS BACKGROUND')}
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                {t('Latar Belakang Barista', 'Barista Background')}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
              {t(
                'Pengalaman kerja barista sekitar empat tahun di beberapa kafe di Bandung (peran dan periode tercantum di bagian Pengalaman). Lingkungan kerja yang cepat mengasah disiplin, komunikasi, dan konsistensi proses—hal yang juga saya bawa saat membangun antarmuka dan alur produk.',
                'Around four years of barista work across several Bandung cafés (roles and periods listed in Experience). Fast-paced service built discipline, communication, and consistent process—habits I also apply when building interfaces and product flows.'
              )}
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-black/50 border border-white/[0.06] text-xs font-mono text-amber-200/90 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t('Presisi dan rutinitas kerja yang rapi membantu saya menulis UI yang terstruktur.', 'Careful routines help me ship structured, maintainable UI.')}</span>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-purple-400 font-semibold tracking-wider uppercase">
                {t('VISUAL', 'VISUAL')}
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                {t('Fotografi', 'Photography')}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
              {t(
                'Fotografi membantu saya memperhatikan komposisi, ruang, dan hierarki visual—pendekatan yang juga saya terapkan pada tata letak antarmuka web.',
                'Photography trains my eye for composition, space, and visual hierarchy—an approach I bring into web layout decisions.'
              )}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase">
                {t('PENDIDIKAN', 'EDUCATION')}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                {t('Pendidikan', 'Education')}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-black/50 border border-white/[0.08] space-y-1">
                <span className="text-emerald-400 font-bold block">UNIVERSITAS PAMULANG</span>
                <span className="text-white font-sans font-medium text-sm block">S1 Teknik Informatika</span>
                <span className="text-zinc-400 block">2023 — {t('Sekarang', 'Present')} • GPA 3.26/4.00</span>
                <p className="text-zinc-500 text-[11px] font-sans pt-1">
                  {t('Fokus: rekayasa perangkat lunak, struktur data, sistem web, basis data.', 'Focus: software engineering, data structures, web systems, databases.')}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-black/50 border border-white/[0.08] space-y-1">
                <span className="text-blue-400 font-bold block">SMKN 12 BANDUNG</span>
                <span className="text-white font-sans font-medium text-sm block">{t('Konstruksi Rangka Pesawat Udara', 'Aircraft Structure Construction')}</span>
                <span className="text-zinc-400 block">{t('Lulus 2017', 'Graduated 2017')}</span>
                <p className="text-zinc-500 text-[11px] font-sans pt-1">
                  {t('Pendidikan vokasi dengan ketelitian dan prosedur kerja yang terstruktur.', 'Vocational training emphasizing precision and structured procedures.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
