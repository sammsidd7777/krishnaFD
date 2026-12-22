import { useMemo, useState } from 'react';
import { Layers, Search, SlidersHorizontal, X } from 'lucide-react';
import { useGetPublicCategoriesQuery } from '../../store/api/baseApi';
import { FALLBACK_CATEGORIES } from '../../data/fallbackCatalog';
import { DEMO_ASSETS } from '../../data/demoAssets';
import { useAppDispatch } from '../../store';
import { openLeadPopup } from '../../store/slices/uiSlice';
import {
  CategoryCard,
  ConsultationBanner,
  EditorialHero,
} from '../components/design-system/LuxuryUI';
import { EditorialReveal } from '../components/motion/LuxuryMotion';

export function CollectionsPage() {
  const dispatch = useAppDispatch();
  const { data: categoriesRes, isLoading } = useGetPublicCategoriesQuery();
  const [activeGroup, setActiveGroup] = useState<'all' | 'Carpets' | 'Flooring'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const apiList = Array.isArray(categoriesRes?.data) ? categoriesRes.data : [];
    return apiList.length > 0 ? apiList : FALLBACK_CATEGORIES;
  }, [categoriesRes]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories.filter((cat: any) => {
      if (activeGroup !== 'all' && cat.group && cat.group !== activeGroup) return false;
      if (activeGroup !== 'all' && !cat.group) {
        const isCarpet = cat.name?.toLowerCase().includes('carpet');
        if (activeGroup === 'Carpets' && !isCarpet) return false;
        if (activeGroup === 'Flooring' && isCarpet) return false;
      }
      if (!q) return true;
      return (
        cat.name?.toLowerCase().includes(q) ||
        cat.subtitle?.toLowerCase().includes(q) ||
        cat.description?.toLowerCase().includes(q)
      );
    });
  }, [categories, activeGroup, searchQuery]);

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] min-h-screen overflow-x-clip">
      <EditorialHero
        eyebrow="Architectural Material Catalogue"
        title="All Collections"
        description="Explore our curated carpet and flooring categories. Select any collection to inspect material specifications, textures, finishes, and room installations."
        backgroundImage={DEMO_ASSETS.wovenChevronGold.src}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Collections' }]}
        rightContent={
          <div className="flex items-baseline md:flex-col md:items-end gap-3 md:gap-1 border-t border-[#F7F0E5]/20 pt-3 md:border-t-0 md:border-l md:border-[#D6AD62]/45 md:pl-7 md:pt-0">
            <span
              className="text-4xl font-normal text-[#D6AD62] leading-none tabular-nums"
              style={{ fontFamily: 'var(--serif)' }}
            >
              {String(categories.length).padStart(2, '0')}
            </span>
            <span className="text-[9.5px] font-medium uppercase tracking-[0.26em] text-[#F7F0E5]/72">
              {categories.length === 1 ? 'Collection' : 'Collections'}
            </span>
          </div>
        }
      />

      {/* Minimal Filter Bar */}
      <div className="bg-[#FAF5EC] border-b border-[#D8C5A5]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#5E604C]">
              <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.5]" />
              Category
            </span>
            <span className="h-3.5 w-px bg-[#D8C5A5]" aria-hidden="true" />
            {(['all', 'Carpets', 'Flooring'] as const).map((grp) => {
              const isSelected = activeGroup === grp;
              return (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setActiveGroup(grp)}
                  className={`py-1 text-[10px] uppercase tracking-[0.22em] transition cursor-pointer ${
                    isSelected
                      ? 'font-semibold text-[#35251C] border-b border-[#D6AD62]'
                      : 'font-medium text-[#635043] hover:text-[#35251C]'
                  }`}
                >
                  {grp === 'all' ? `All (${categories.length})` : grp}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#5E604C]" />
            <input
              type="text"
              placeholder="Filter collections…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-b border-[#D8C5A5] focus:border-[#D6AD62] pl-6 pr-6 py-1.5 text-xs text-[#35251C] placeholder:text-[#635043]/75 transition focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[#635043] hover:text-[#35251C]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        {isLoading && categories.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="aspect-[3/4] bg-[#D8C5A5] animate-pulse" />
            ))}
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="border border-[#D8C5A5] bg-[#FAF5EC] p-16 text-center space-y-3 max-w-xl mx-auto">
            <Layers className="w-7 h-7 text-[#D6AD62] mx-auto stroke-[1.4]" />
            <h2 className="text-2xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
              No Matching Collections
            </h2>
            <p className="text-xs text-[#635043]">Try clearing your search or choosing another group.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredCategories.map((cat: any, idx: number) => (
              <EditorialReveal key={cat._id || cat.slug} delay={Math.min(idx * 0.05, 0.25)}>
                <CategoryCard category={cat} index={idx} />
              </EditorialReveal>
            ))}
          </div>
        )}
      </section>

      <ConsultationBanner
        onOpenQuote={() => dispatch(openLeadPopup({ sourcePage: '/collections' }))}
      />
    </main>
  );
}
