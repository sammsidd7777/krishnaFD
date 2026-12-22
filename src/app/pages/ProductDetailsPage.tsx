import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  Calculator,
  Check,
  CheckCircle2,
  Eye,
  Layers,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  useCreateLeadMutation,
  useGetPublicProductQuery,
  useTrackVisitMutation,
} from '../../store/api/baseApi';
import { FALLBACK_PRODUCTS } from '../../data/fallbackCatalog';
import { ShowroomImage } from '../components/common/ShowroomImage';
import { useAppDispatch } from '../../store';
import { openLeadPopup, openMeasurementModal } from '../../store/slices/uiSlice';
import {
  CinematicFlooringShowcase,
  type ShowcaseScene,
} from '../components/showcase/CinematicFlooringShowcase';

gsap.registerPlugin(ScrollTrigger);

const SCENE_LABELS = [
  'Primary Interior',
  'Texture Macro',
  'Architectural Pattern',
  'Installed Room',
];

export function ProductDetailsPage() {
  const { idOrSlug = '' } = useParams();
  const dispatch = useAppDispatch();
  const bodyRef = useRef<HTMLDivElement>(null);

  const { data: res, isLoading } = useGetPublicProductQuery(idOrSlug, {
    skip: !idOrSlug,
  });
  const [trackVisit] = useTrackVisitMutation();
  const [createLead, { isLoading: submittingLead }] = useCreateLeadMutation();

  const product = useMemo(() => {
    if (res?.data) return res.data;
    const normalized = decodeURIComponent(idOrSlug).toLowerCase();
    return (
      FALLBACK_PRODUCTS.find(
        (p) => p.slug.toLowerCase() === normalized || p._id === idOrSlug
      ) || null
    );
  }, [res, idOrSlug]);

  const showcaseScenes = useMemo<ShowcaseScene[]>(() => {
    if (!product) return [];
    const seen = new Set<string>();
    const list: ShowcaseScene[] = [];
    const push = (src: string, label: string, description?: string) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      list.push({
        src,
        label,
        category: product.category?.name || 'Architectural Collection',
        description: description || product.shortDescription || product.description,
      });
    };

    (Array.isArray(product.images) ? product.images : []).forEach((src: string, i: number) => {
      push(src, SCENE_LABELS[i] || `Interior Scene ${i + 1}`);
    });
    (Array.isArray(product.roomImages) ? product.roomImages : []).forEach((src: string, i: number) => {
      push(src, `Room Setting ${i + 1}`);
    });
    (Array.isArray(product.textureImages) ? product.textureImages : []).forEach(
      (src: string, i: number) => {
        push(src, `Surface Detail ${i + 1}`);
      }
    );
    return list;
  }, [product]);

  // Coverage Estimator
  const [calcUnit, setCalcUnit] = useState<'ft' | 'm'>('ft');
  const [calcLength, setCalcLength] = useState('16');
  const [calcWidth, setCalcWidth] = useState('12');
  const [calcWastage, setCalcWastage] = useState<0 | 5 | 10 | 15>(10);

  // Enquiry Form
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [cityLocation, setCityLocation] = useState('');
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [requirementDescription, setRequirementDescription] = useState('');
  const [enquirySuccess, setEnquirySuccess] = useState('');
  const [enquiryError, setEnquiryError] = useState('');

  useEffect(() => {
    setEnquirySuccess('');
    setEnquiryError('');
  }, [idOrSlug]);

  useEffect(() => {
    if (!product?._id || String(product._id).startsWith('local-')) return;
    trackVisit({
      sessionId: sessionStorage.getItem('kc_visitor_session_id') || undefined,
      path: `/collections/product/${product.slug || product._id}`,
      title: product.seoTitle || product.name,
      entityType: 'product',
      entityId: product._id,
    }).catch(() => {});
  }, [product?._id, product?.slug, product?.seoTitle, product?.name, trackVisit]);

  // GSAP scroll-triggered editorial reveals below the full-screen showcase
  useEffect(() => {
    if (!bodyRef.current || !product) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.pdp-reveal').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, bodyRef);

    return () => ctx.revert();
  }, [product]);

  const handleEnquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setEnquiryError('');
    setEnquirySuccess('');
    try {
      const response = await createLead({
        customerName,
        mobile,
        email,
        cityLocation,
        propertyType,
        requirementDescription:
          requirementDescription || `Product enquiry for ${product?.name} (${product?.sku || ''})`,
        interestedProduct: String(product?._id || '').startsWith('local-') ? null : product?._id,
        interestedProductName: product?.name,
        interestedCategory: product?.category?.name || '',
        sourcePage: `/collections/product/${product?.slug || idOrSlug}`,
      }).unwrap();
      setEnquirySuccess(
        response?.message || 'Thank you. Our New Delhi desk will contact you shortly.'
      );
      setCustomerName('');
      setMobile('');
      setEmail('');
      setCityLocation('');
      setRequirementDescription('');
    } catch (err: any) {
      setEnquiryError(
        err?.data?.message ||
          'Unable to submit enquiry right now. Please contact us via WhatsApp or phone.'
      );
    }
  };

  const coverage = useMemo(() => {
    const l = parseFloat(calcLength);
    const w = parseFloat(calcWidth);
    if (!Number.isFinite(l) || !Number.isFinite(w) || l <= 0 || w <= 0) return null;
    const rawSqFt = calcUnit === 'ft' ? l * w : l * w * 10.7639104;
    const rawSqM = calcUnit === 'm' ? l * w : (l * w) / 10.7639104;
    const mult = 1 + calcWastage / 100;
    return {
      netSqFt: rawSqFt,
      netSqM: rawSqM,
      totalSqFt: rawSqFt * mult,
      totalSqM: rawSqM * mult,
    };
  }, [calcLength, calcWidth, calcUnit, calcWastage]);

  if (isLoading && !product) {
    return (
      <main className="min-h-screen bg-[#17130F] flex items-center justify-center text-[#D6AD62]">
        <p className="text-[10px] uppercase tracking-[0.3em] animate-pulse">
          Preparing Showcase…
        </p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F7F0E5] text-[#35251C] pt-36 pb-24 px-6 text-center space-y-5">
        <p className="text-[10px] uppercase tracking-[0.26em] text-[#D6AD62]">
          Specification Not Found
        </p>
        <h1 className="text-4xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
          Product Unavailable
        </h1>
        <Link to="/collections" className="luxury-btn-primary">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Collections
        </Link>
      </main>
    );
  }

  const categorySlug = product.category?.slug || '';
  const categoryName = product.category?.name || 'Collections';
  const isCarpet = product.category?.group === 'Carpets';

  const featuresList: string[] = Array.isArray(product.features) ? product.features : [];
  const applicationsList: string[] =
    Array.isArray(product.applications) && product.applications.length > 0
      ? product.applications
      : Array.isArray(product.usage)
        ? product.usage
        : [];
  const relatedProducts: any[] = Array.isArray(product.relatedProducts)
    ? product.relatedProducts
    : [];

  const colorNames: string[] = [
    ...(Array.isArray(product.availableColors) ? product.availableColors : []),
    ...(product.color && !(Array.isArray(product.availableColors) && product.availableColors.length)
      ? [product.color]
      : []),
  ];

  const specRows: { label: string; value: string }[] = [
    ...(product.sku ? [{ label: 'Reference / SKU', value: product.sku }] : []),
    ...(product.category?.name ? [{ label: 'Collection', value: product.category.name }] : []),
    ...(product.material ? [{ label: 'Material', value: product.material }] : []),
    ...(product.texture ? [{ label: 'Texture & Finish', value: product.texture }] : []),
    ...(product.color ? [{ label: 'Primary Tone', value: product.color }] : []),
    ...(Array.isArray(product.availableColors) && product.availableColors.length > 0
      ? [{ label: 'Available Colours', value: product.availableColors.join(', ') }]
      : []),
    ...(Array.isArray(product.availableSizes) && product.availableSizes.length > 0
      ? [{ label: 'Dimensions', value: product.availableSizes.join(', ') }]
      : []),
    ...(Array.isArray(product.thickness) && product.thickness.length > 0
      ? [{ label: 'Thickness', value: product.thickness.join(' / ') }]
      : []),
    ...(product.rollWidth ? [{ label: 'Roll Width', value: product.rollWidth }] : []),
    ...(product.tileSize ? [{ label: 'Tile / Plank Format', value: product.tileSize }] : []),
    ...(product.backing ? [{ label: 'Backing', value: product.backing }] : []),
    ...(product.installationType ? [{ label: 'Installation', value: product.installationType }] : []),
    ...(product.priceRange ? [{ label: 'Indicative Range', value: product.priceRange }] : []),
    ...(Array.isArray(product.specifications)
      ? product.specifications
          .filter((s: any) => s?.label && s?.value)
          .map((s: any) => ({
            label: s.label,
            value: `${s.value}${s.unit ? ` ${s.unit}` : ''}`,
          }))
      : []),
  ];

  const inputClass =
    'w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C] placeholder:text-[#635043]/75 focus:border-[#D6AD62] focus:bg-[#FAF5EC] focus:outline-none transition';

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] min-h-screen overflow-x-clip">
      {/* FULL-SCREEN CINEMATIC LUXURY FLOORING SHOWCASE */}
      <CinematicFlooringShowcase
        mode="inline"
        title={product.name}
        category={categoryName}
        sku={product.sku}
        subtitle={product.shortDescription || product.description}
        material={product.material}
        finish={product.texture}
        thickness={Array.isArray(product.thickness) ? product.thickness.join(' / ') : undefined}
        dimensions={
          product.tileSize ||
          product.rollWidth ||
          (Array.isArray(product.availableSizes) ? product.availableSizes[0] : undefined)
        }
        priceRange={product.priceRange}
        highlights={featuresList}
        colorNames={colorNames}
        scenes={showcaseScenes}
        backTo={categorySlug ? `/collections/category/${encodeURIComponent(categorySlug)}` : '/collections'}
        backLabel={`Back to ${categoryName}`}
        model3dUrl={product.model3dUrl}
        isDemo={Boolean(product.isDemo)}
        onRequestQuote={() =>
          dispatch(
            openLeadPopup({
              interestedProduct: String(product._id).startsWith('local-') ? undefined : product._id,
              interestedProductName: product.name,
              interestedCategory: categoryName,
              sourcePage: `/collections/product/${product.slug || product._id}`,
            })
          )
        }
        onRequestSwatch={() =>
          dispatch(
            openLeadPopup({
              interestedProduct: String(product._id).startsWith('local-') ? undefined : product._id,
              interestedProductName: `${product.name} (Physical Swatch)`,
              interestedCategory: categoryName,
              sourcePage: `/collections/product/${product.slug || product._id}`,
            })
          )
        }
      />

      {/* SCROLL-TRIGGERED EDITORIAL DETAILS BODY */}
      <div
        ref={bodyRef}
        id="product-details-body"
        className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-24 space-y-20"
      >
        {/* Narrative, Highlights & Quick Tools */}
        <section className="pdp-reveal grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
              <span className="h-px w-8 bg-[#D6AD62]" /> Material Narrative
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] leading-[1.08]"
              style={{ fontFamily: 'var(--serif)' }}
            >
              Designed for Quiet Permanence
            </h2>
            <p className="text-sm text-[#4C3B31] leading-[1.9] font-light max-w-2xl">
              {product.description}
            </p>

            {applicationsList.length > 0 && (
              <div className="pt-3 space-y-2.5">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#5E604C] flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#D6AD62]" /> Recommended Environments
                </p>
                <div className="flex flex-wrap gap-2">
                  {applicationsList.map((app, i) => (
                    <span
                      key={i}
                      className="border border-[#D8C5A5] bg-[#FAF5EC] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#35251C]"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-4">
              <button
                type="button"
                onClick={() => dispatch(openMeasurementModal())}
                className="luxury-btn-outline-dark"
              >
                Schedule Site Measurement
              </button>
              {isCarpet ? (
                <Link to="/visualize" className="luxury-btn-primary">
                  <Eye className="w-3.5 h-3.5" /> Open Room Visualizer
                </Link>
              ) : (
                <Link to="/carpet-calculator" className="luxury-btn-primary">
                  <Calculator className="w-3.5 h-3.5" /> Multi-Room Calculator
                </Link>
              )}
            </div>
          </div>

          {featuresList.length > 0 && (
            <div className="lg:col-span-5 border border-[#D8C5A5] bg-[#FAF5EC] p-7 sm:p-9 space-y-4">
              <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#5E604C] flex items-center gap-2 border-b border-[#D8C5A5] pb-3.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D6AD62]" /> Defining Characteristics
              </h3>
              <ul className="space-y-3">
                {featuresList.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#35251C]">
                    <Check className="w-4 h-4 text-[#D6AD62] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Technical Specifications + Direct Enquiry */}
        <section className="pdp-reveal grid lg:grid-cols-12 gap-10 pt-14 border-t border-[#D8C5A5] items-start">
          <div className="lg:col-span-7 border border-[#D8C5A5] bg-[#FAF5EC] p-7 sm:p-9 space-y-5">
            <div className="flex items-center justify-between border-b border-[#D8C5A5] pb-4">
              <h2 className="text-3xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
                Technical Specification
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.2em] text-[#5E604C]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D6AD62]" /> Swatch-Verified
              </span>
            </div>
            <div className="divide-y divide-[#D8C5A5]/65">
              {specRows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3.5 text-xs">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#635043]">
                    {row.label}
                  </span>
                  <span className="sm:col-span-2 text-[#35251C] font-normal">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#D6AD62]/45 bg-[#FAF5EC] p-7 sm:p-9 space-y-4">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
              Private Enquiry
            </p>
            <h2 className="text-3xl font-normal leading-tight" style={{ fontFamily: 'var(--serif)' }}>
              Enquire About {product.name}
            </h2>
            {enquirySuccess && (
              <div className="border border-emerald-700/25 bg-emerald-50 p-3 text-xs text-emerald-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{enquirySuccess}</span>
              </div>
            )}
            {enquiryError && (
              <div className="border border-[#9F2D2B]/35 bg-[#9F2D2B]/8 p-3 text-xs text-[#7C2422]">
                {enquiryError}
              </div>
            )}
            <form onSubmit={handleEnquirySubmit} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className={inputClass}
              />
              <input
                type="tel"
                required
                placeholder="Mobile / WhatsApp *"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className={inputClass}
              />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="City"
                  value={cityLocation}
                  onChange={(e) => setCityLocation(e.target.value)}
                  className={inputClass}
                />
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as 'Residential' | 'Commercial')}
                  className={inputClass}
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
              <textarea
                rows={3}
                placeholder="Approximate room area, finish preference, or timeline..."
                value={requirementDescription}
                onChange={(e) => setRequirementDescription(e.target.value)}
                className={inputClass}
              />
              <button
                type="submit"
                disabled={submittingLead}
                className="luxury-btn-primary w-full disabled:opacity-60"
              >
                {submittingLead ? 'Submitting…' : 'Submit Enquiry'}
              </button>
            </form>
          </div>
        </section>

        {/* Inline Coverage Estimator */}
        <section className="pdp-reveal border border-[#D8C5A5] bg-[#EFE6D7]/65 p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#5E604C] flex items-center gap-2">
              <Ruler className="w-3.5 h-3.5 text-[#D6AD62]" /> Quick Planning Estimator
            </p>
            <h2 className="text-3xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
              Estimate Coverage for This Finish
            </h2>
            <p className="text-xs text-[#4C3B31] leading-relaxed">
              Add 5%–10% allowance for straight rooms or 10%–15% for patterned/angled layouts. Need
              multiple rooms? Open the{' '}
              <Link to="/carpet-calculator" className="underline decoration-[#D6AD62] text-[#35251C]">
                multi-room calculator
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4 items-end">
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#635043] space-y-1.5">
              <span>Length ({calcUnit})</span>
              <input
                type="number"
                min="0"
                step="any"
                value={calcLength}
                onChange={(e) => setCalcLength(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="text-[10px] uppercase tracking-[0.2em] text-[#635043] space-y-1.5">
              <span>Width ({calcUnit})</span>
              <input
                type="number"
                min="0"
                step="any"
                value={calcWidth}
                onChange={(e) => setCalcWidth(e.target.value)}
                className={inputClass}
              />
            </label>
            <div className="flex border border-[#D8C5A5] bg-[#FAF5EC]">
              {(['ft', 'm'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setCalcUnit(u)}
                  className={`flex-1 py-2.5 text-[10px] uppercase tracking-[0.2em] cursor-pointer ${
                    calcUnit === u ? 'bg-[#35251C] text-[#F7F0E5]' : 'text-[#635043]'
                  }`}
                >
                  {u === 'ft' ? 'Feet' : 'Meters'}
                </button>
              ))}
            </div>
            <div className="sm:col-span-3 flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#35251C]/10">
              <div className="flex flex-wrap gap-2">
                {([0, 5, 10, 15] as const).map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setCalcWastage(pct)}
                    className={`px-3 py-1.5 border text-[9.5px] uppercase tracking-[0.18em] cursor-pointer ${
                      calcWastage === pct
                        ? 'border-[#35251C] bg-[#35251C] text-[#F7F0E5]'
                        : 'border-[#D8C5A5] bg-[#FAF5EC] text-[#635043]'
                    }`}
                  >
                    +{pct}% Wastage
                  </button>
                ))}
              </div>
              {coverage && (
                <div className="text-right">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#5E604C]">
                    Recommended Order
                  </p>
                  <p
                    className="text-2xl text-[#35251C] tabular-nums"
                    style={{ fontFamily: 'var(--serif)' }}
                  >
                    {coverage.totalSqFt.toFixed(1)} sq ft{' '}
                    <span className="text-sm text-[#635043]">
                      ({coverage.totalSqM.toFixed(2)} sq m)
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pdp-reveal space-y-8 pt-6 border-t border-[#D8C5A5]">
            <h2 className="text-3xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
              Related in {categoryName}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel: any) => (
                <Link
                  key={rel._id}
                  to={`/collections/product/${encodeURIComponent(rel.slug || rel._id)}`}
                  className="group border border-[#D8C5A5]/80 bg-[#FAF5EC] overflow-hidden hover:border-[#D6AD62] transition"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#D8C5A5]">
                    {rel.images?.[0] && (
                      <ShowroomImage
                        src={rel.images[0]}
                        alt={rel.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    )}
                  </div>
                  <div className="p-4 space-y-1">
                    <span className="text-[9px] uppercase tracking-[0.22em] text-[#D6AD62]">
                      {rel.category?.name || categoryName}
                    </span>
                    <h3
                      className="text-xl font-normal text-[#35251C] group-hover:text-[#5E604C] transition"
                      style={{ fontFamily: 'var(--serif)' }}
                    >
                      {rel.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
