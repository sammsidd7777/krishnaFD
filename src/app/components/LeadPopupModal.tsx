import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { useLocation } from 'react-router';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { useAppDispatch, useAppSelector } from '../../store';
import { closeLeadPopup } from '../../store/slices/uiSlice';
import { useCreateLeadMutation, useGetPublicCategoriesQuery } from '../../store/api/baseApi';
import { FALLBACK_CATEGORIES } from '../../data/fallbackCatalog';
import { LUXURY_EASE } from './motion/LuxuryMotion';

export function LeadPopupModal() {
  const dispatch = useAppDispatch();
  const dragControls = useDragControls();
  const location = useLocation();
  const { leadPopupOpen, leadPopupContext } = useAppSelector((state) => state.ui);
  const { data: catRes } = useGetPublicCategoriesQuery();
  const [createLead, { isLoading }] = useCreateLeadMutation();

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [interestedCategory, setInterestedCategory] = useState(
    leadPopupContext.interestedCategory || ''
  );
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [cityLocation, setCityLocation] = useState('');
  const [preferredContactTime, setPreferredContactTime] = useState('');
  const [requirementDescription, setRequirementDescription] = useState('');
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setInterestedCategory(leadPopupContext.interestedCategory || '');
  }, [leadPopupContext.interestedCategory]);

  useEffect(() => {
    if (!leadPopupOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dispatch(closeLeadPopup({ rememberDismissal: true }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [leadPopupOpen, dispatch]);

  const categories =
    Array.isArray(catRes?.data) && catRes.data.length > 0 ? catRes.data : FALLBACK_CATEGORIES;

  const handleClose = () => {
    setSubmittedLeadId(null);
    setErrorMsg('');
    dispatch(closeLeadPopup({ rememberDismissal: true }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const res = await createLead({
        customerName,
        mobile,
        email,
        interestedProduct: leadPopupContext.interestedProduct?.startsWith('local-')
          ? null
          : leadPopupContext.interestedProduct || null,
        interestedProductName: leadPopupContext.interestedProductName || '',
        interestedCategory: interestedCategory || leadPopupContext.interestedCategory || '',
        propertyType,
        cityLocation,
        preferredContactTime,
        requirementDescription,
        sourcePage: leadPopupContext.sourcePage || location.pathname,
      }).unwrap();

      setSubmittedLeadId(res?.data?.leadId || 'RECEIVED');
      setCustomerName('');
      setMobile('');
      setEmail('');
      setCityLocation('');
      setPreferredContactTime('');
      setRequirementDescription('');
    } catch (err: any) {
      setErrorMsg(
        err?.data?.message ||
          'Unable to reach our enquiry server right now. Please try WhatsApp or call +91 93191 06111.'
      );
    }
  };

  const inputClass =
    'w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C] placeholder:text-[#635043]/75 focus:border-[#D6AD62] focus:bg-[#FAF5EC] focus:outline-none transition';

  return (
    <AnimatePresence>
      {leadPopupOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          className="ke-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Request a Quotation or Consultation"
        >
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 48 }}
            transition={{ duration: 0.34, ease: LUXURY_EASE }}
            drag={typeof window !== 'undefined' && window.innerWidth < 768 ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.38 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 600) {
                handleClose();
              }
            }}
            className="ke-sheet-panel md:max-w-lg border border-[#D6AD62]/45 bg-[#FAF5EC] px-6 pt-4 md:p-9 text-[#35251C] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.5)]"
          >
            <div
              className="ke-sheet-handle cursor-grab touch-none"
              aria-hidden="true"
              onPointerDown={(e) => dragControls.start(e)}
            />
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close enquiry dialog"
              className="absolute right-4 top-4 md:right-5 md:top-5 h-10 w-10 inline-flex items-center justify-center text-[#635043] hover:text-[#35251C] transition cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>

            {submittedLeadId ? (
              <div className="py-8 text-center space-y-5">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#D6AD62] stroke-[1.4]" />
                <h3
                  className="text-3xl font-normal text-[#35251C]"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  Enquiry Received
                </h3>
                <p className="text-xs sm:text-sm text-[#635043] leading-relaxed">
                  Reference ID:{' '}
                  <span className="font-mono font-semibold text-[#35251C]">{submittedLeadId}</span>
                  . Our New Delhi advisory desk will reach out shortly with swatches and pricing.
                </p>
                <button type="button" onClick={handleClose} className="luxury-btn-primary">
                  Return to Showroom
                </button>
              </div>
            ) : (
              <>
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
                  Krishna Enterprises · Private Desk
                </p>
                <h3
                  className="mt-2 text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.08] text-[#35251C]"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  Request a Quote or Swatch
                </h3>
                {leadPopupContext.interestedProductName && (
                  <p className="mt-2 text-xs text-[#635043]">
                    Specification:{' '}
                    <strong className="font-medium text-[#35251C]">
                      {leadPopupContext.interestedProductName}
                    </strong>
                  </p>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                  {errorMsg && (
                    <div className="border border-[#9F2D2B]/35 bg-[#9F2D2B]/8 px-3.5 py-2.5 text-xs text-[#7C2422]">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value as 'Residential' | 'Commercial')}
                      className={inputClass}
                    >
                      <option value="Residential">Residential Space</option>
                      <option value="Commercial">Commercial / Hospitality</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      placeholder="City / Project Location"
                      value={cityLocation}
                      onChange={(e) => setCityLocation(e.target.value)}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="Preferred Contact Time"
                      value={preferredContactTime}
                      onChange={(e) => setPreferredContactTime(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  {!leadPopupContext.interestedProductName && (
                    <select
                      value={interestedCategory}
                      onChange={(e) => setInterestedCategory(e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select Collection (optional)</option>
                      {categories.map((c: any) => (
                        <option key={c._id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  )}

                  <textarea
                    rows={3}
                    placeholder="Share approximate area (sq ft), preferred finish, and timeline..."
                    value={requirementDescription}
                    onChange={(e) => setRequirementDescription(e.target.value)}
                    className={inputClass}
                  />

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="luxury-btn-primary w-full disabled:opacity-60"
                  >
                    {isLoading ? 'Submitting Enquiry…' : 'Submit Private Enquiry'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
