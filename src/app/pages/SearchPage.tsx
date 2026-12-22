import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Search, Layers } from 'lucide-react';
import {
  useGetPublicCategoriesQuery,
  useGetPublicProductsQuery,
} from '../../store/api/baseApi';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from '../../data/fallbackCatalog';
import { DEMO_ASSETS } from '../../data/demoAssets';
import { useAppDispatch } from '../../store';
import { openLeadPopup } from '../../store/slices/uiSlice';
import {
  CategoryCard,
  ConsultationBanner,
  EditorialHero,
  ProductCard,
} from '../components/design-system/LuxuryUI';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const dispatch = useAppDispatch();

  const { data: prodRes } = useGetPublicProductsQuery({ limit: 100 });
  const { data: catRes } = useGetPublicCategoriesQuery();

  const products: any[] = useMemo(() => {
    const api = Array.isArray(prodRes?.data) ? prodRes.data : [];
    return api.length > 0 ? api : FALLBACK_PRODUCTS;
  }, [prodRes]);

  const categories: any[] = useMemo(() => {
    const api = Array.isArray(catRes?.data) ? catRes.data : [];
    return api.length > 0 ? api : FALLBACK_CATEGORIES;
  }, [catRes]);

  const normalized = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!normalized) return products.slice(0, 9);
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(normalized) ||
        p.sku?.toLowerCase().includes(normalized) ||
        p.category?.name?.toLowerCase().includes(normalized) ||
        p.material?.toLowerCase().includes(normalized) ||
        p.color?.toLowerCase().includes(normalized) ||
        p.description?.toLowerCase().includes(normalized)
    );
  }, [products, normalized]);

  const matchingCategories = useMemo(() => {
    if (!normalized) return categories.slice(0, 3);
    return categories.filter(
      (c) =>
        c.name?.toLowerCase().includes(normalized) ||
        c.description?.toLowerCase().includes(normalized)
    );
  }, [categories, normalized]);

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] min-h-screen">
      <EditorialHero
        eyebrow="Catalogue Search"
        title={normalized ? `Results for “${query}”` : 'Search the Showroom'}
        description="Find carpets, modular tiles, European oak, SPC, vinyl, bamboo, or specification SKUs."
        backgroundImage={DEMO_ASSETS.hotelBanquetHall.src}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Search' }]}
      />

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 space-y-14">
        <div className="border border-[#D8C5A5] bg-[#FAF5EC] p-6">
          <div className="relative max-w-2xl">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D6AD62]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchParams(e.target.value ? { q: e.target.value } : {});
              }}
              placeholder="Search Axminster, oak, SPC, bamboo, carpet tile..."
              className="w-full border-b border-[#D8C5A5] bg-transparent pl-8 pr-4 py-2.5 text-lg text-[#35251C] placeholder:text-[#635043]/65 focus:border-[#D6AD62] focus:outline-none"
              style={{ fontFamily: 'var(--serif)' }}
            />
          </div>
        </div>

        {matchingCategories.length > 0 && (
          <div className="space-y-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5E604C]">
              Relevant Collections ({matchingCategories.length})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingCategories.slice(0, 3).map((cat, idx) => (
                <CategoryCard key={cat._id || cat.slug} category={cat} index={idx} />
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5E604C]">
            {normalized ? `Matching Specifications (${matchingProducts.length})` : 'Curated Specifications'}
          </p>

          {matchingProducts.length === 0 ? (
            <div className="border border-[#D8C5A5] bg-[#FAF5EC] p-16 text-center space-y-4">
              <Layers className="w-7 h-7 text-[#D6AD62] mx-auto" />
              <h2 className="text-2xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
                No Specifications Found
              </h2>
              <p className="text-xs text-[#635043]">
                No matches for &ldquo;{query}&rdquo;. Explore our complete material catalogue.
              </p>
              <Link to="/collections" className="luxury-btn-primary">
                Browse Collections
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
              {matchingProducts.map((p) => (
                <ProductCard
                  key={p._id}
                  product={p}
                  onEnquire={() =>
                    dispatch(
                      openLeadPopup({
                        interestedProduct: p._id,
                        interestedProductName: p.name,
                        interestedCategory: p.category?.name,
                        sourcePage: '/search',
                      })
                    )
                  }
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ConsultationBanner
        onOpenQuote={() => dispatch(openLeadPopup({ sourcePage: '/search' }))}
      />
    </main>
  );
}
