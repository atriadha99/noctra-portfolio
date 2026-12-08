'use client';

import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpDown, Sparkles } from 'lucide-react';
import { projectsData } from '@/data/projects';
import { useStreamingStore } from '@/store/streamingStore';
import { useLanguageStore } from '@/store/languageStore';
import ProjectCard from './ProjectCard';

export default function StreamingCatalogFilter() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    bookmarkedIds,
  } = useStreamingStore();

  const [sortBy, setSortBy] = useState<'match' | 'year' | 'title'>('match');
  const { t } = useLanguageStore();

  const categories = useMemo(() => [
    { id: 'ALL', label: t('Semua Proyek', 'All Projects') },
    { id: 'Web Development', label: 'Web Development' },
    { id: 'Mobile Development', label: 'Mobile Development' },
    { id: 'UI/UX', label: 'UI/UX' },
    { id: 'Backend & Database', label: 'Backend & Database' },
    { id: 'Experimental', label: 'Experimental' },
    { id: 'MY_LIST', label: t('Daftar Saya', 'My List') },
  ], [t]);

  const filteredProjects = useMemo(() => {
    let list = [...projectsData];

    if (selectedCategory === 'MY_LIST') {
      list = list.filter((p) => bookmarkedIds.includes(p.id));
    } else if (selectedCategory !== 'ALL') {
      list = list.filter(
        (p) =>
          p.categories?.includes(selectedCategory as any) ||
          p.categoryGroup === selectedCategory ||
          p.category.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          (p.taglineEn && p.taglineEn.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q) ||
          p.role.toLowerCase().includes(q) ||
          p.techStack.some((ts) => ts.toLowerCase().includes(q))
      );
    }

    list.sort((a, b) => {
      if (sortBy === 'match') return (b.matchScore || 0) - (a.matchScore || 0);
      if (sortBy === 'year') return b.year.localeCompare(a.year);
      return a.title.localeCompare(b.title);
    });

    return list;
  }, [selectedCategory, searchQuery, sortBy, bookmarkedIds]);

  const hasActiveFilter = selectedCategory !== 'ALL' || searchQuery.trim().length > 0;

  const clearAllFilters = () => {
    setSelectedCategory('ALL');
    setSearchQuery('');
  };

  return (
    <div id="catalog" className="px-4 sm:px-8 md:px-12 py-12 border-t border-white/[0.08] space-y-8 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#E50914] mb-2 uppercase font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('KATALOG PROYEK', 'PROJECT CATALOG')}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            {t('Telusuri Proyek', 'Browse Projects')}
          </h2>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
          <span>
            {t('MENAMPILKAN', 'SHOWING')}{' '}
            <strong className="text-white font-bold">{filteredProjects.length}</strong>{' '}
            {t('DARI', 'OF')}{' '}
            <strong className="text-white font-bold">{projectsData.length}</strong>
          </span>
          {hasActiveFilter && (
            <button
              onClick={clearAllFilters}
              className="text-[#E50914] hover:underline transition-colors cursor-pointer"
            >
              {t('Reset', 'Reset')}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 p-3 rounded-2xl bg-zinc-950/70 border border-white/10 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count =
              cat.id === 'MY_LIST'
                ? bookmarkedIds.length
                : cat.id === 'ALL'
                ? projectsData.length
                : projectsData.filter((p) =>
                    p.categories?.includes(cat.id as any) ||
                    p.category.toLowerCase().includes(cat.id.toLowerCase())
                  ).length;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono whitespace-nowrap transition-all flex items-center gap-1.5 active:scale-95 ${
                  isSelected
                    ? 'bg-white text-black font-bold shadow-md'
                    : 'bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/[0.08]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-black/10 text-black' : 'bg-white/10 text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Cari judul, teknologi...', 'Search title, tech...')}
              aria-label={t('Cari proyek', 'Search projects')}
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-zinc-900 border border-white/10 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label={t('Hapus pencarian', 'Clear search')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300">
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'match' | 'year' | 'title')}
              aria-label={t('Urutkan', 'Sort')}
              className="bg-transparent text-white text-xs font-mono focus:outline-none cursor-pointer"
            >
              <option value="year" className="bg-zinc-900 text-white">{t('Tahun', 'Year')}</option>
              <option value="title" className="bg-zinc-900 text-white">A–Z</option>
              <option value="match" className="bg-zinc-900 text-white">{t('Relevansi', 'Relevance')}</option>
            </select>
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-zinc-950/40 border border-dashed border-white/10 space-y-3">
          <p className="text-base font-mono text-zinc-300">
            {t('Tidak ada proyek yang cocok dengan filter/pencarian.', 'No projects match your filter/search.')}
          </p>
          <button
            onClick={clearAllFilters}
            className="px-5 py-2.5 rounded-xl bg-white text-black font-mono text-xs font-bold hover:bg-zinc-200 transition-colors mt-2"
          >
            {t('Reset Filter', 'Reset filters')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map((project) => (
            <div key={project.id} className="w-full">
              <ProjectCard project={project} className="w-full" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
