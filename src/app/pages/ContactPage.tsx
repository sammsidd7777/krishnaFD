import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useSubmitContactMutation } from '../../store/api/baseApi';
import { DEMO_ASSETS } from '../../data/demoAssets';
import { EditorialHero } from '../components/design-system/LuxuryUI';
import {
  businessContact,
  createMailtoHref,
  createPhoneHref,
  createWhatsAppLink,
} from '../../config/businessContact';

export function ContactPage() {
  const [submitContact, { isLoading }] = useSubmitContactMutation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');
    try {
      const res = await submitContact({ name, email, phone, subject, message }).unwrap();
      setSuccessMsg(
        res?.message || 'Thank you for reaching out. Our New Delhi desk will contact you shortly.'
      );
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err: any) {
      setErrorMsg(
        err?.data?.message ||
          'Unable to send your message right now. Please reach us directly via WhatsApp or phone.'
      );
    }
  };

  const whatsappHref = createWhatsAppLink(
    'Hello Krishna Enterprises, I would like to enquire about carpets and flooring.'
  );

  const inputClass =
    'w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-4 py-3 text-sm text-[#35251C] placeholder:text-[#635043]/75 focus:border-[#D6AD62] focus:bg-[#FAF5EC] focus:outline-none transition';

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] min-h-screen">
      <EditorialHero
        eyebrow="Enquiry Desk · New Delhi"
        title="Contact & Showroom"
        description="Share your preferred collection, approximate square footage, city, and timeline for physical swatch coordination and a tailored quotation."
        backgroundImage={DEMO_ASSETS.heroModernApartment.src}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Dark Contact Panel */}
          <div className="lg:col-span-5 showroom-surface-dark text-[#F7F0E5] p-8 sm:p-12 flex flex-col justify-between gap-10 border border-[#D6AD62]/25">
            <div className="space-y-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
                Krishna Enterprises
              </p>
              <h2
                className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-tight"
                style={{ fontFamily: 'var(--serif)' }}
              >
                Speak With Our Material Desk
              </h2>
              <p className="text-xs sm:text-sm text-[#F7F0E5]/70 leading-[1.85] font-light">
                Private consultations, physical swatch dispatches, commercial BOQ requests, and
                residential showroom visits.
              </p>
            </div>

            <div className="space-y-5 text-xs sm:text-sm border-t border-[#F7F0E5]/12 pt-7 font-light">
              <a
                href={businessContact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 text-[#F7F0E5]/85 hover:text-[#D6AD62] transition"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-[#D6AD62]" />
                <span>{businessContact.fullAddress}</span>
              </a>
              <div className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 shrink-0 text-[#D6AD62]" />
                <a href={createPhoneHref()} className="hover:text-[#D6AD62] transition">
                  {businessContact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3.5">
                <Mail className="w-4 h-4 shrink-0 text-[#D6AD62]" />
                <a href={createMailtoHref()} className="hover:text-[#D6AD62] break-all transition">
                  {businessContact.email}
                </a>
              </div>
              <div className="flex items-center gap-3.5 text-[#F7F0E5]/65">
                <Clock3 className="w-4 h-4 shrink-0 text-[#D6AD62]" />
                <span>{businessContact.workingHours}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-btn-light"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Advisory
              </a>
              <a
                href={businessContact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-btn-outline-light"
              >
                Directions <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF5EC] border border-[#D8C5A5] p-8 sm:p-12 space-y-6">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
                Direct Message
              </p>
              <h2
                className="text-3xl sm:text-4xl font-normal tracking-[-0.02em]"
                style={{ fontFamily: 'var(--serif)' }}
              >
                Request a Quotation or Sample
              </h2>
            </div>

            {successMsg && (
              <div className="border border-emerald-700/25 bg-emerald-50 p-4 text-xs text-emerald-900 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}
            {errorMsg && (
              <div className="border border-[#9F2D2B]/35 bg-[#9F2D2B]/8 p-4 text-xs text-[#7C2422]">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="text"
                  placeholder="Collection / Material Interest"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={inputClass}
                />
              </div>

              <textarea
                rows={5}
                required
                placeholder="Tell us about your project, approximate area (sq ft), delivery location, and timeline *"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={inputClass}
              />

              <button
                type="submit"
                disabled={isLoading}
                className="luxury-btn-primary disabled:opacity-60"
              >
                {isLoading ? 'Sending Message…' : 'Submit Private Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
