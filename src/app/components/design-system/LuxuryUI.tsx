import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { businessContact } from '../../../config/businessContact';
import { DEMO_ASSETS, getOptimizedImageSources } from '../../../data/demoAssets';
import { ShowroomImage } from '../common/ShowroomImage';
import { LUXURY_EASE } from '../motion/LuxuryMotion';

export const SHOWROOM_TOKENS = {
  espresso: '#17130F',
  mocha: '#35251C',
  ivory: '#F7F0E5',
  cream: '#FAF5EC',
  charcoal: '#35251C',
  black: '#17130F',
  gold: '#D6AD62',
  beige: '#D8C5A5',
  sage: '#92947A',
  muted: '#635043',
  border: 'rgba(53, 37, 28, 0.13)',
};

const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  'carpet-tiles': DEMO_ASSETS.officeFlooring.src,
  'wall-to-wall-carpets': DEMO_ASSETS.luxuryCarpetCollection.src,
  'office-carpets': DEMO_ASSETS.studioCarpetTiles.src,
  'commercial-carpets': DEMO_ASSETS.hotelBanquetHall.src,
  'designer-carpets': DEMO_ASSETS.handTuftedRug.src,
  'bedroom-carpets': DEMO_ASSETS.bedroomFlooring.src,
  'vinyl-flooring': DEMO_ASSETS.vinylFlooring.src,
  'wooden-flooring': DEMO_ASSETS.modernWoodenFlooring.src,
  'bamboo-flooring': DEMO_ASSETS.bambooFlooring.src,
  'outdoor-decking': DEMO_ASSETS.outdoorTimberDeck.src,
  'spc-flooring': DEMO_ASSETS.spcWalnutPenthouse.src,
  'pvc-flooring': DEMO_ASSETS.spcWarmLiving.src,
  'laminate-flooring': DEMO_ASSETS.laminateKitchen.src,
  'artificial-grass': DEMO_ASSETS.artificialGrass.src,
};

export function getCategoryFallbackImage(slug?: string, group?: string): string {
  const key = String(slug || '').trim().toLowerCase();
  if (key && CATEGORY_FALLBACK_IMAGES[key]) {
    return CATEGORY_FALLBACK_IMAGES[key];
  }
  if (String(group || '').toLowerCase() === 'flooring') {
    return DEMO_ASSETS.naturalOakLiving.src;
  }
  return DEMO_ASSETS.luxuryCarpetCollection.src;
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: { label: string; to?: string }[];
  dark?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-2 text-[9px] font-medium uppercase tracking-[0.26em] ${
        dark ? 'text-[#F7F0E5]/65' : 'text-[#635043]'
      }`}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={idx} className="inline-flex items-center gap-2">
            {idx > 0 && <ChevronRight className="w-2.5 h-2.5 opacity-55" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={`transition ${
                  dark ? 'hover:text-[#D6AD62]' : 'hover:text-[#35251C]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={dark ? 'text-[#D6AD62]' : 'text-[#35251C]'}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function EditorialHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  backgroundImage,
  rightContent,
  topRightAction,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; to?: string }[];
  backgroundImage?: string;
  rightContent?: ReactNode;
  topRightAction?: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#17130F] text-[#F7F0E5] min-h-[340px] lg:min-h-[420px] flex flex-col justify-between overflow-hidden border-b border-[#D6AD62]/25">
      {backgroundImage && (() => {
        const opt = getOptimizedImageSources(backgroundImage);
        const imgNode = (
          <motion.img
            src={backgroundImage}
            alt={title}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.dataset.fallbackApplied) {
                img.dataset.fallbackApplied = '1';
                img.src = DEMO_ASSETS.heroParisianLiving.src;
              }
            }}
            initial={reduceMotion ? { scale: 1 } : { scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1.4, ease: LUXURY_EASE }}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-95 contrast-[1.06] saturate-[1.08]"
          />
        );
        return opt ? (
          <picture className="contents">
            {opt.avifSrc && <source srcSet={opt.avifSrc} type="image/avif" />}
            <source srcSet={opt.webpSrcSet} type="image/webp" sizes="100vw" />
            {imgNode}
          </picture>
        ) : (
          imgNode
        );
      })()}
      <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/78 via-[#17130F]/30 to-[#17130F]/26" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#17130F]/68 via-[#17130F]/22 to-transparent" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 75% at 78% 45%, rgba(214, 173, 98, 0.14), transparent 68%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-28 sm:pt-32 flex flex-wrap items-center justify-between gap-4">
        <div>
          {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} dark />}
        </div>
        {topRightAction && <div className="shrink-0">{topRightAction}</div>}
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 pb-12 sm:pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.75, ease: LUXURY_EASE }}
            className="space-y-4 max-w-3xl"
          >
            {eyebrow && (
              <p className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#D6AD62]">
                <span className="h-px w-8 bg-[#D6AD62]" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-normal tracking-[-0.025em] leading-[1.03] text-[#F7F0E5]"
              style={{ fontFamily: 'var(--serif)' }}
            >
              {title}
            </h1>
            {description && (
              <p className="text-xs sm:text-sm text-[#F7F0E5]/78 leading-[1.8] max-w-xl font-light">
                {description}
              </p>
            )}
          </motion.div>
          {rightContent && <div className="shrink-0">{rightContent}</div>}
        </div>
      </div>
    </section>
  );
}

export const PageHeader = EditorialHero;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}) {
  return (
    <div
      className={`space-y-3 ${
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'
      }`}
    >
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] ${
            align === 'center' ? 'justify-center' : ''
          } ${dark ? 'text-[#D6AD62]' : 'text-[#5E604C]'}`}
        >
          <span className="h-px w-7 bg-[#D6AD62]" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-normal tracking-[-0.025em] leading-[1.08] ${
          dark ? 'text-[#F7F0E5]' : 'text-[#35251C]'
        }`}
        style={{ fontFamily: 'var(--serif)' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-xs sm:text-sm leading-[1.8] font-light ${
            dark ? 'text-[#F7F0E5]/72' : 'text-[#635043]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function ConsultationBanner({ onOpenQuote }: { onOpenQuote: () => void }) {
  return (
    <section className="bg-[#17130F] text-[#F7F0E5] border-y border-[#D6AD62]/20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <p className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#D6AD62]">
            <span className="h-px w-8 bg-[#D6AD62]" aria-hidden="true" />
            Private Advisory · New Delhi
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em] leading-[1.1] text-[#F7F0E5]"
            style={{ fontFamily: 'var(--serif)' }}
          >
            Schedule a Private Material Consultation
          </h2>
          <p className="text-xs sm:text-sm text-[#F7F0E5]/70 leading-[1.8] font-light max-w-lg">
            Receive curated physical swatches, technical specifications, and tailored quantity
            guidance for residential, corporate, or hospitality spaces.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onOpenQuote}
            className="luxury-btn-light"
          >
            Request Consultation <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <a
            href={`tel:${businessContact.phone}`}
            className="luxury-btn-outline-light"
          >
            {businessContact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export function CategoryCard({
  category,
  index,
}: {
  category: {
    _id?: string;
    name: string;
    slug: string;
    group?: string;
    subtitle?: string;
    description?: string;
    coverImage?: string;
    image?: string;
    productCount?: number;
  };
  curved?: boolean;
  index?: number;
}) {
  const cover =
    category.coverImage ||
    category.image ||
    getCategoryFallbackImage(category.slug, category.group);
  const count = category.productCount ?? 0;

  return (
    <Link
      to={`/collections/category/${encodeURIComponent(category.slug)}`}
      data-cursor="EXPLORE"
      className="group relative block aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-[#35251C]"
    >
      <ShowroomImage
        src={cover}
        fallbackSrc={getCategoryFallbackImage(category.slug, category.group)}
        alt={category.name}
        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 340px"
        className="absolute inset-0 h-full w-full object-cover object-[center_62%] transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/88 via-[#17130F]/22 to-[#17130F]/15 transition-opacity duration-500 group-hover:opacity-95" />

      <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 text-[9px] font-medium uppercase tracking-[0.24em]">
        <span className="text-[#F7F0E5]/78">
          {typeof index === 'number'
            ? String(index + 1).padStart(2, '0')
            : category.group || 'Collection'}
        </span>
        {count > 0 && (
          <span className="text-[#D6AD62]">
            {String(count).padStart(2, '0')} {count === 1 ? 'Piece' : 'Pieces'}
          </span>
        )}
      </div>

      <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-[#F7F0E5]">
        <div className="space-y-1.5 min-w-0">
          {category.group && (
            <p className="text-[9px] font-medium uppercase tracking-[0.26em] text-[#D6AD62]">
              {category.group}
            </p>
          )}
          <h3
            className="text-2xl sm:text-3xl font-normal tracking-[-0.015em] leading-[1.12] truncate"
            style={{ fontFamily: 'var(--serif)' }}
          >
            {category.name}
          </h3>
          {(category.subtitle || category.description) && (
            <p className="text-[11px] text-[#F7F0E5]/75 line-clamp-2 leading-[1.6] font-light max-w-xs">
              {category.subtitle || category.description}
            </p>
          )}
          <span className="inline-flex items-center gap-2 pt-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#F7F0E5] border-b border-[#D6AD62]/60 pb-0.5">
            View Collection
            <ArrowRight className="w-3 h-3 text-[#D6AD62] transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ProductCard({
  product,
  categoryName,
  onEnquire,
}: {
  product: any;
  categoryName?: string;
  onEnquire: () => void;
}) {
  const detailUrl = `/collections/product/${encodeURIComponent(product.slug || product._id)}`;

  const primaryImg: string =
    product.images?.[0] || product.roomImages?.[0] || product.textureImages?.[0] || '';
  const secondaryCandidate = resolveSecondaryImage(product, primaryImg);
  const totalViews = countProductViews(product);
  const specEntries = buildProductSpecEntries(product);

  const overlayLabel =
    product.subcategory || product.pattern || (product.isFeatured ? 'Signature' : '');
  const categoryLabel =
    categoryName || product.category?.name || product.subcategory || 'Collection';
  const summaryText = product.shortDescription || product.description || '';

  return (
    <article className="group flex h-full flex-col bg-[#FAF5EC] border border-[#35251C]/8 transition-colors duration-500 hover:border-[#D6AD62]/55">
      <Link
        to={detailUrl}
        data-cursor="VIEW"
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE6D7] block"
      >
        {primaryImg ? (
          <ShowroomImage
            src={primaryImg}
            fallbackSrc={getCategoryFallbackImage(product.category?.slug, product.category?.group)}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              secondaryCandidate
                ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
                : 'group-hover:scale-[1.05]'
            }`}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-[0.22em] text-[#635043]">
            {product.name}
          </div>
        )}

        {secondaryCandidate && (
          <img
            src={secondaryCandidate.src}
            alt={`${product.name} — ${secondaryCandidate.label}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 scale-100 transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-[1.05]"
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#17130F]/65 via-[#17130F]/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {overlayLabel && (
          <span className="pointer-events-none absolute top-4 left-4 bg-[#F7F0E5]/92 backdrop-blur-xs px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.24em] text-[#35251C]">
            {overlayLabel}
          </span>
        )}

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 text-[9px] font-medium uppercase tracking-[0.22em] text-[#F7F0E5] opacity-0 translate-y-1.5 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          <span>{secondaryCandidate ? secondaryCandidate.label : 'View Specification'}</span>
          {totalViews > 1 && <span className="text-[#D6AD62]">{totalViews} Angles</span>}
        </div>
      </Link>

      <div className="p-6 flex flex-1 flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#5E604C]">
            <span className="truncate">{categoryLabel}</span>
            {product.sku && <span className="shrink-0 text-[#635043] font-mono">{product.sku}</span>}
          </div>

          <Link to={detailUrl} className="block">
            <h3
              className="text-2xl font-normal tracking-[-0.015em] text-[#35251C] group-hover:text-[#5E604C] transition-colors leading-[1.15]"
              style={{ fontFamily: 'var(--serif)' }}
            >
              {product.name}
            </h3>
          </Link>

          {summaryText && (
            <p className="text-xs text-[#635043] line-clamp-2 leading-[1.7] font-light">
              {summaryText}
            </p>
          )}
        </div>

        <div className="space-y-4">
          {specEntries.length > 0 && (
            <dl className="border-t border-[#D8C5A5]/65 pt-3 space-y-1.5 text-[11px]">
              {specEntries.map((spec) => (
                <div key={spec.label} className="flex items-baseline justify-between gap-3">
                  <dt className="text-[9px] uppercase tracking-[0.2em] text-[#635043] shrink-0">
                    {spec.label}
                  </dt>
                  <dd className="text-[#35251C] font-normal text-right truncate">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {Array.isArray(product.availableColors) && product.availableColors.length > 0 && (
            <p className="text-[10px] text-[#635043] truncate">
              <span className="uppercase tracking-[0.18em] text-[#5E604C] mr-1.5">Finishes:</span>
              {product.availableColors.slice(0, 4).join(' · ')}
            </p>
          )}

          <div className="pt-3 border-t border-[#D8C5A5]/65 flex items-center justify-between gap-3">
            <Link
              to={detailUrl}
              className="group/link inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#35251C] hover:text-[#5E604C] transition"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D6AD62] transition-transform duration-300 group-hover/link:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={onEnquire}
              className="border border-[#35251C]/80 bg-transparent px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#35251C] hover:bg-[#35251C] hover:text-[#F7F0E5] transition cursor-pointer"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function resolveSecondaryImage(
  product: any,
  primaryImg: string
): { src: string; label: string } | null {
  const candidates: { src?: string; label: string }[] = [
    { src: product?.roomImages?.[0], label: 'Interior View' },
    { src: product?.images?.[3], label: 'Interior View' },
    { src: product?.textureImages?.[0], label: 'Texture Detail' },
    { src: product?.images?.[1], label: 'Close-Up View' },
    { src: product?.images?.[2], label: 'Pattern Detail' },
  ];

  for (const item of candidates) {
    if (item.src && item.src !== primaryImg) {
      return { src: item.src, label: item.label };
    }
  }
  return null;
}

function countProductViews(product: any): number {
  const seen = new Set<string>();
  const lists = [product?.images, product?.roomImages, product?.textureImages];
  for (const list of lists) {
    if (Array.isArray(list)) {
      for (const src of list) {
        if (src) seen.add(src);
      }
    }
  }
  return seen.size;
}

function buildProductSpecEntries(product: any): { label: string; value: string }[] {
  const entries: { label: string; value: string }[] = [];
  const usedLabels = new Set<string>();

  const pushSpec = (label: string, value?: string) => {
    const clean = String(value || '').trim();
    const key = label.toLowerCase();
    if (!clean || usedLabels.has(key) || entries.length >= 3) return;
    usedLabels.add(key);
    entries.push({ label, value: clean });
  };

  pushSpec('Material', product?.material);
  if (product?.texture) {
    pushSpec('Finish', product.texture);
  } else if (product?.tileSize) {
    pushSpec('Format', product.tileSize);
  } else if (product?.rollWidth) {
    pushSpec('Roll Width', product.rollWidth);
  }

  if (Array.isArray(product?.thickness) && product.thickness[0]) {
    pushSpec('Thickness', product.thickness[0]);
  } else if (product?.color) {
    pushSpec('Tone', product.color);
  }

  if (entries.length < 3 && Array.isArray(product?.specifications)) {
    for (const s of product.specifications) {
      if (s?.label && s?.value) {
        pushSpec(s.label, `${s.value}${s.unit ? ` ${s.unit}` : ''}`);
      }
    }
  }

  return entries;
}
