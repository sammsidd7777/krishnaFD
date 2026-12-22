import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  ChevronDown,
  Layers,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  useGetPublicCategoriesQuery,
  useGetPublicCategoryQuery,
  useGetPublicProductsQuery,
} from '../../store/api/baseApi';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from '../../data/fallbackCatalog';
import { useAppDispatch } from '../../store';
import { openLeadPopup } from '../../store/slices/uiSlice';
import {
  CategoryCard,
  ConsultationBanner,
  EditorialHero,
  ProductCard,
  getCategoryFallbackImage,
} from '../components/design-system/LuxuryUI';
import { EditorialReveal, LUXURY_EASE } from '../components/motion/LuxuryMotion';

function EditorialSelect({
  value,
  onChange,
  placeholder,
  options,
  ariaLabel,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  options: { label: string; value: string }[];
  ariaLabel: string;
}) {
  const isActive = Boolean(value);
  return (
    <div className="relative inline-flex items-center">
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`appearance-none bg-transparent py-1.5 pl-1 pr-6 text-[10px] uppercase tracking-[0.2em] cursor-pointer transition focus:outline-none ${
          isActive
            ? 'font-semibold text-[#35251C] underline decoration-[#D6AD62] underline-offset-4'
            : 'font-medium text-[#635043] hover:text-[#35251C]'
        }`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-0.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#5E604C]" />
    </div>
  );
}

export function CategoryProductsPage() {
  const { categorySlug = '' } = useParams();
  const decodedSlug = decodeURIComponent(categorySlug).trim();
  const normalizedSlug = decodedSlug.toLowerCase();
  const dispatch = useAppDispatch();
  const filterDragControls = useDragControls();

  const { data: singleCatRes, isLoading: singleCatLoading } = useGetPublicCategoryQuery(
    decodedSlug,
    { skip: !decodedSlug }
  );
  const { data: allCatsRes } = useGetPublicCategoriesQuery();

  const allCategories: any[] = useMemo(() => {
    const apiList = Array.isArray(allCatsRes?.data) ? allCatsRes.data : [];
    return apiList.length > 0 ? apiList : FALLBACK_CATEGORIES;
  }, [allCatsRes]);

  const category = useMemo(() => {
    if (singleCatRes?.data) return singleCatRes.data;
    return (
      allCategories.find(
        (c) =>
          String(c.slug || '').toLowerCase() === normalizedSlug ||
          String(c._id || '') === decodedSlug
      ) || null
    );
  }, [singleCatRes, allCategories, normalizedSlug, decodedSlug]);

  const { data: prodRes, isLoading: prodLoading } = useGetPublicProductsQuery(
    { category: category?.slug || decodedSlug, limit: 100 },
    { skip: !decodedSlug }
  );

  const rawProducts: any[] = useMemo(() => {
    if (Array.isArray(singleCatRes?.data?.products) && singleCatRes.data.products.length > 0) {
      return singleCatRes.data.products;
    }
    const apiList: any[] = Array.isArray(prodRes?.data) ? prodRes.data : [];
    if (apiList.length > 0 && category) {
      return apiList.filter(
        (p) =>
          String(p.category?._id || p.category) === String(category._id) ||
          String(p.category?.slug || '').toLowerCase() === String(category.slug || '').toLowerCase()
      );
    }
    return FALLBACK_PRODUCTS.filter(
      (p) => p.category.slug.toLowerCase() === normalizedSlug
    );
  }, [singleCatRes, prodRes, category, normalizedSlug]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterMaterial, setFilterMaterial] = useState('');
  const [filterThickness, setFilterThickness] = useState('');
  const [filterColor, setFilterColor] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'name'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSearchQuery('');
    setFilterMaterial('');
    setFilterThickness('');
    setFilterColor('');
    setSortBy('featured');
    setMobileFilterOpen(false);
  }, [decodedSlug]);

  const filterOptions = useMemo(() => {
    const materials = new Set<string>();
    const thicknesses = new Set<string>();
    const colors = new Set<string>();
    rawProducts.forEach((p) => {
      if (p.material) materials.add(p.material);
      if (Array.isArray(p.thickness)) p.thickness.forEach((t: string) => t && thicknesses.add(t));
      if (p.color) colors.add(p.color);
    });
    return {
      materials: Array.from(materials).sort(),
      thicknesses: Array.from(thicknesses).sort(),
      colors: Array.from(colors).sort(),
    };
  }, [rawProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = rawProducts.filter((p) => {
      if (filterMaterial && p.material !== filterMaterial) return false;
      if (filterThickness && !(Array.isArray(p.thickness) && p.thickness.includes(filterThickness))) {
        return false;
      }
      if (filterColor && p.color !== filterColor) return false;
      if (!q) return true;
      return (
        p.name?.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.material?.toLowerCase().includes(q) ||
        p.color?.toLowerCase().includes(q)
      );
    });
    if (sortBy === 'name') {
      return [...list].sort((a, b) => String(a.name).localeCompare(String(b.name)));
    }
    return list;
  }, [rawProducts, searchQuery, filterMaterial, filterThickness, filterColor, sortBy]);

  const relatedCategories = useMemo(
    () =>
      allCategories
        .filter((c) => String(c.slug || '').toLowerCase() !== normalizedSlug)
        .slice(0, 3),
    [allCategories, normalizedSlug]
  );

  const activeCategoryName = category?.name || decodedSlug.replace(/-/g, ' ');
  const activeCategorySlug = category?.slug || decodedSlug;
  const hasFilters = Boolean(searchQuery || filterMaterial || filterThickness || filterColor);

  const clearFilters = () => {
    setSearchQuery('');
    setFilterMaterial('');
    setFilterThickness('');
    setFilterColor('');
  };

  if (!singleCatLoading && !category && rawProducts.length === 0) {
    return (
      <main className="min-h-screen bg-[#F7F0E5] text-[#35251C] pt-36 pb-24 px-6 text-center space-y-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
          404 · Collection Unavailable
        </p>
        <h1 className="text-4xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
          Category Not Found
        </h1>
        <p className="text-xs sm:text-sm text-[#635043] max-w-md mx-auto">
          The requested collection &ldquo;{decodedSlug}&rdquo; does not exist or is inactive.
        </p>
        <Link to="/collections" className="luxury-btn-primary">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Collections
        </Link>
      </main>
    );
  }

  const bannerImage =
    category?.coverImage ||
    category?.image ||
    rawProducts[0]?.roomImages?.[0] ||
    rawProducts[0]?.images?.[0] ||
    getCategoryFallbackImage(activeCategorySlug, category?.group);

  return (
    <main className="min-h-screen bg-[#F7F0E5] text-[#35251C] overflow-x-clip">
      <EditorialHero
        eyebrow={category?.group ? `${category.group} Collection` : 'Architectural Catalogue'}
        title={activeCategoryName}
        description={category?.description || category?.subtitle}
        backgroundImage={bannerImage}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Collections', to: '/collections' },
          { label: activeCategoryName },
        ]}
        topRightAction={
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.24em] text-[#F7F0E5]/78 hover:text-[#D6AD62] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Collections
          </Link>
        }
        rightContent={
          <div className="flex items-baseline md:flex-col md:items-end gap-3 md:gap-1 border-t border-[#F7F0E5]/20 pt-3 md:border-t-0 md:border-l md:border-[#D6AD62]/45 md:pl-7 md:pt-0">
            <span
              className="text-4xl font-normal text-[#D6AD62] leading-none tabular-nums"
              style={{ fontFamily: 'var(--serif)' }}
            >
              {String(rawProducts.length).padStart(2, '0')}
            </span>
            <span className="text-[9.5px] font-medium uppercase tracking-[0.26em] text-[#F7F0E5]/72">
              {rawProducts.length === 1 ? 'Specification' : 'Specifications'}
            </span>
          </div>
        }
      />

      {/* Minimal Filter Bar */}
      <div className="bg-[#FAF5EC] border-b border-[#D8C5A5]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-4">
          <div className="flex lg:hidden items-center justify-between">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#5E604C]" /> Filters
            </button>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#635043]">
              {filteredProducts.length} Pieces
            </span>
          </div>

          <div className="hidden lg:flex items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#5E604C]">
                <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.5]" /> Filter
              </span>
              {filterOptions.materials.length > 0 && (
                <>
                  <span className="h-3.5 w-px bg-[#D8C5A5]" />
                  <EditorialSelect
                    ariaLabel="Filter by material"
                    value={filterMaterial}
                    onChange={setFilterMaterial}
                    placeholder="Material"
                    options={filterOptions.materials.map((m) => ({ label: m, value: m }))}
                  />
                </>
              )}
              {filterOptions.thicknesses.length > 0 && (
                <>
                  <span className="h-3.5 w-px bg-[#D8C5A5]" />
                  <EditorialSelect
                    ariaLabel="Filter by thickness"
                    value={filterThickness}
                    onChange={setFilterThickness}
                    placeholder="Thickness"
                    options={filterOptions.thicknesses.map((t) => ({ label: t, value: t }))}
                  />
                </>
              )}
              {filterOptions.colors.length > 0 && (
                <>
                  <span className="h-3.5 w-px bg-[#D8C5A5]" />
                  <EditorialSelect
                    ariaLabel="Filter by finish color"
                    value={filterColor}
                    onChange={setFilterColor}
                    placeholder="Tone"
                    options={filterOptions.colors.map((c) => ({ label: c, value: c }))}
                  />
                </>
              )}
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-[9.5px] uppercase tracking-[0.2em] text-[#9F2D2B] underline underline-offset-4 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-5 shrink-0">
              <div className="relative">
                <Search className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#5E604C]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search collection…"
                  className="w-44 bg-transparent border-b border-[#D8C5A5] focus:border-[#D6AD62] pl-5 pr-5 py-1 text-xs focus:outline-none"
                />
              </div>
              <div className="inline-flex items-center gap-1.5">
                <ArrowUpDown className="w-3 h-3 text-[#5E604C]" />
                <EditorialSelect
                  ariaLabel="Sort products"
                  value={sortBy}
                  onChange={(next) => setSortBy((next || 'featured') as 'featured' | 'name')}
                  placeholder=""
                  options={[
                    { label: 'Featured', value: 'featured' },
                    { label: 'Name A–Z', value: 'name' },
                  ]}
                />
              </div>
              <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#635043]">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 z-[1100] bg-[#17130F]/65 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.34, ease: LUXURY_EASE }}
              drag="y"
              dragControls={filterDragControls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.35 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 90 || info.velocity.y > 500) {
                  setMobileFilterOpen(false);
                }
              }}
              className="fixed inset-x-0 bottom-0 z-[1110] max-h-[82dvh] rounded-t-[22px] bg-[#FAF5EC] border-t border-[#D6AD62]/45 px-6 pt-4 pb-[calc(24px+env(safe-area-inset-bottom,0px))] flex flex-col justify-between lg:hidden shadow-[0_-20px_50px_-14px_rgba(0,0,0,0.4)]"
            >
              <div
                className="ke-sheet-handle cursor-grab touch-none"
                aria-hidden="true"
                onPointerDown={(e) => filterDragControls.start(e)}
              />
              <div className="space-y-4 overflow-y-auto pb-4">
                <div className="flex items-center justify-between border-b border-[#D8C5A5] pb-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                    Filter Collection
                  </span>
                  <button
                    type="button"
                    aria-label="Close filters"
                    onClick={() => setMobileFilterOpen(false)}
                    className="h-9 w-9 inline-flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, material, tone…"
                  className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/50 px-3.5 py-3 text-sm"
                />
                {filterOptions.materials.length > 0 && (
                  <select
                    value={filterMaterial}
                    onChange={(e) => setFilterMaterial(e.target.value)}
                    className="w-full border border-[#D8C5A5] bg-[#FAF5EC] px-3.5 py-3 text-sm"
                  >
                    <option value="">All Materials</option>
                    {filterOptions.materials.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                )}
                {filterOptions.colors.length > 0 && (
                  <select
                    value={filterColor}
                    onChange={(e) => setFilterColor(e.target.value)}
                    className="w-full border border-[#D8C5A5] bg-[#FAF5EC] px-3.5 py-3 text-sm"
                  >
                    <option value="">All Tones</option>
                    {filterOptions.colors.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div className="flex gap-2.5 pt-4 border-t border-[#D8C5A5]">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="luxury-btn-outline-dark flex-1"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="luxury-btn-primary flex-1"
                >
                  Apply ({filteredProducts.length})
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Product Grid */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        {prodLoading && filteredProducts.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="aspect-[4/5] bg-[#D8C5A5] animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="border border-[#D8C5A5] bg-[#FAF5EC] py-16 px-6 text-center space-y-4 max-w-xl mx-auto">
            <Layers className="w-7 h-7 text-[#D6AD62] mx-auto stroke-[1.4]" />
            <h2 className="text-2xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
              No Matching Specifications
            </h2>
            <p className="text-xs text-[#635043]">
              {hasFilters
                ? 'Adjust your filters or request physical swatches directly from our advisory team.'
                : 'New specifications for this collection are being catalogued. Request physical swatches directly from our showroom desk.'}
            </p>
            {hasFilters ? (
              <button type="button" onClick={clearFilters} className="luxury-btn-primary">
                Clear Filters
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  dispatch(
                    openLeadPopup({
                      interestedCategory: activeCategoryName,
                      sourcePage: `/collections/category/${activeCategorySlug}`,
                    })
                  )
                }
                className="luxury-btn-primary"
              >
                Request Physical Swatches
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
            {filteredProducts.map((p: any, idx: number) => (
              <EditorialReveal key={p._id} delay={Math.min(idx * 0.05, 0.25)}>
                <ProductCard
                  product={p}
                  categoryName={category?.name}
                  onEnquire={() =>
                    dispatch(
                      openLeadPopup({
                        interestedProduct: p._id,
                        interestedProductName: p.name,
                        interestedCategory: category?.name || p.category?.name,
                        sourcePage: `/collections/category/${activeCategorySlug}`,
                      })
                    )
                  }
                />
              </EditorialReveal>
            ))}
          </div>
        )}
      </section>

      {/* Related Collections */}
      {relatedCategories.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-20 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#D8C5A5] pt-14">
            <div>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
                Continue Exploring
              </p>
              <h2
                className="mt-1.5 text-3xl sm:text-4xl font-normal text-[#35251C]"
                style={{ fontFamily: 'var(--serif)' }}
              >
                Related Collections
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#35251C] hover:text-[#5E604C] transition"
            >
              All Collections <ArrowRight className="w-3.5 h-3.5 text-[#D6AD62]" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedCategories.map((relCat: any, idx: number) => (
              <CategoryCard key={relCat._id || relCat.slug} category={relCat} index={idx} />
            ))}
          </div>
        </section>
      )}

      <ConsultationBanner
        onOpenQuote={() =>
          dispatch(
            openLeadPopup({
              interestedCategory: activeCategoryName,
              sourcePage: `/collections/category/${activeCategorySlug}`,
            })
          )
        }
      />
    </main>
  );
}
