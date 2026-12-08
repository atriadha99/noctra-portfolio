'use client';

import React from 'react';
import { projectsData } from '@/data/projects';
import { useLanguageStore } from '@/store/languageStore';
import Top10CarouselRow from './Top10CarouselRow';

export default function StreamingRowsShowcase() {
  const { t } = useLanguageStore();

  // Flagship project highlights
  const top10Projects = [
    'kcd-wilayah-8',
    'noctra-portfolio',
    'temucashflow',
    'pt-abb-dashboard',
    'sabda-alam-web',
    'portal-ekskul-binusa',
    'lendspace-hki',
    'noctra-velocitra',
    'yare-coffee',
    'ecommerce-platform',
  ]
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean) as typeof projectsData;

  return (
    <section id="trending" className="relative z-20 space-y-6 md:space-y-10 pb-12 -mt-16 sm:-mt-24 md:-mt-32">
      <Top10CarouselRow
        id="top-10"
        title={t('Pilihan Proyek', 'Project Highlights')}
        projects={top10Projects}
      />
    </section>
  );
}
