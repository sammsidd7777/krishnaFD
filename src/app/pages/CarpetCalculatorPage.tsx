import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Download,
  Plus,
  Printer,
  RotateCcw,
  Ruler,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router';
import { carpetCatalog } from '../../data/carpetCatalog';
import { DEMO_ASSETS } from '../../data/demoAssets';
import { useAppDispatch } from '../../store';
import { openLeadPopup } from '../../store/slices/uiSlice';
import { EditorialHero } from '../components/design-system/LuxuryUI';
import { businessContact } from '../../config/businessContact';

type Unit = 'ft' | 'm';

interface RoomEntry {
  id: string;
  label: string;
  length: string;
  width: string;
  unit: Unit;
}

const SQ_FEET_PER_SQ_METER = 10.7639104167;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function getPriceBounds(priceRange: string) {
  const matches = priceRange.match(/₹\s*([\d,]+(?:\.\d+)?)/g) ?? [];
  const prices = matches
    .map((m) => Number(m.replace(/[₹,\s]/g, '')))
    .filter((p) => Number.isFinite(p) && p >= 0);
  if (prices.length === 0) return null;
  return { min: prices[0], max: prices[prices.length - 1] };
}

function formatArea(value: number) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(value);
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

let roomCounter = 1;
const createRoom = (label: string): RoomEntry => ({
  id: `room-${++roomCounter}`,
  label,
  length: '',
  width: '',
  unit: 'ft',
});

export function CarpetCalculatorPage() {
  const dispatch = useAppDispatch();
  const defaultCarpetId = String(carpetCatalog[0]?.id ?? '');

  const [rooms, setRooms] = useState<RoomEntry[]>([
    { id: 'room-1', label: 'Living Room', length: '18', width: '14', unit: 'ft' },
  ]);
  const [globalUnit, setGlobalUnit] = useState<Unit>('ft');
  const [wastage, setWastage] = useState(10);
  const [selectedCarpetId, setSelectedCarpetId] = useState(defaultCarpetId);

  const selectedCarpet = useMemo(
    () => carpetCatalog.find((c) => String(c.id) === selectedCarpetId) ?? carpetCatalog[0],
    [selectedCarpetId]
  );

  const roomCalculations = useMemo(() => {
    return rooms.map((room) => {
      const l = parsePositive(room.length);
      const w = parsePositive(room.width);
      if (l === null || w === null) {
        return { ...room, valid: false, areaSqFt: 0, areaSqM: 0 };
      }
      const areaSqFt =
        room.unit === 'ft' ? l * w : l * w * SQ_FEET_PER_SQ_METER;
      const areaSqM = areaSqFt / SQ_FEET_PER_SQ_METER;
      return { ...room, valid: true, areaSqFt, areaSqM };
    });
  }, [rooms]);

  const totals = useMemo(() => {
    const validRooms = roomCalculations.filter((r) => r.valid);
    const netSqFt = validRooms.reduce((sum, r) => sum + r.areaSqFt, 0);
    const netSqM = validRooms.reduce((sum, r) => sum + r.areaSqM, 0);
    const multiplier = 1 + wastage / 100;
    const grossSqFt = netSqFt * multiplier;
    const grossSqM = netSqM * multiplier;
    const wastageSqFt = grossSqFt - netSqFt;
    const bounds = selectedCarpet ? getPriceBounds(selectedCarpet.priceRange) : null;
    const minCost = bounds ? grossSqFt * bounds.min : null;
    const maxCost = bounds ? grossSqFt * bounds.max : null;
    return {
      validCount: validRooms.length,
      netSqFt,
      netSqM,
      wastageSqFt,
      grossSqFt,
      grossSqM,
      bounds,
      minCost,
      maxCost,
    };
  }, [roomCalculations, wastage, selectedCarpet]);

  const addRoom = () => {
    const labels = ['Master Bedroom', 'Dining Area', 'Executive Study', 'Lounge', 'Corridor'];
    const label = labels[(rooms.length - 1) % labels.length] || `Room ${rooms.length + 1}`;
    setRooms((prev) => [...prev, { ...createRoom(label), unit: globalUnit }]);
  };

  const removeRoom = (id: string) => {
    setRooms((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const updateRoom = (id: string, patch: Partial<RoomEntry>) => {
    setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const handleGlobalUnit = (next: Unit) => {
    setGlobalUnit(next);
    setRooms((prev) => prev.map((r) => ({ ...r, unit: next })));
  };

  const handleReset = () => {
    setGlobalUnit('ft');
    setWastage(10);
    setSelectedCarpetId(defaultCarpetId);
    setRooms([{ id: 'room-1', label: 'Living Room', length: '', width: '', unit: 'ft' }]);
  };

  const handleDownloadSummary = () => {
    const lines = [
      'KRISHNA ENTERPRISES — ESTIMATED CARPET & FLOORING SUMMARY',
      `Prepared: ${new Date().toLocaleString('en-IN')}`,
      `Showroom: ${businessContact.fullAddress}`,
      `Contact: ${businessContact.phoneDisplay} | ${businessContact.email}`,
      '------------------------------------------------------------',
      `Selected Finish: ${selectedCarpet?.name || 'Not specified'}`,
      `Indicative Rate: ${selectedCarpet?.priceRange || 'On request'}`,
      `Wastage Allowance: ${wastage}%`,
      '',
      'ROOMS:',
      ...roomCalculations.map((r, i) =>
        r.valid
          ? `  ${i + 1}. ${r.label} — ${r.length} × ${r.width} ${r.unit} = ${formatArea(r.areaSqFt)} sq ft (${formatArea(r.areaSqM)} sq m)`
          : `  ${i + 1}. ${r.label} — Dimensions pending`
      ),
      '',
      'SUMMARY:',
      `  Net Total Area: ${formatArea(totals.netSqFt)} sq ft (${formatArea(totals.netSqM)} sq m)`,
      `  Wastage Allowance (+${wastage}%): ${formatArea(totals.wastageSqFt)} sq ft`,
      `  Recommended Order Quantity: ${formatArea(totals.grossSqFt)} sq ft (${formatArea(totals.grossSqM)} sq m)`,
      totals.minCost !== null && totals.maxCost !== null
        ? `  Indicative Material Budget: ${formatCurrency(totals.minCost)}${totals.bounds && totals.bounds.max !== totals.bounds.min ? ` – ${formatCurrency(totals.maxCost)}` : ''}`
        : '  Indicative Material Budget: Price on request',
      '',
      'NOTE: Planning estimate only. Final quantities, seams, underlay, and commercial quotation are confirmed after site measurement.',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `krishna-enterprises-flooring-estimate-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleRequestQuote = () => {
    dispatch(
      openLeadPopup({
        interestedProductName: `${selectedCarpet?.name || 'Carpet Estimate'} — ${formatArea(totals.grossSqFt)} sq ft (+${wastage}% wastage)`,
        interestedCategory: selectedCarpet?.spaceCategories?.[0] || 'Carpets',
        sourcePage: '/carpet-calculator',
      })
    );
  };

  const inputClass =
    'w-full border border-[#D8C5A5] bg-[#F7F0E5]/50 px-3.5 py-2.5 text-sm text-[#35251C] placeholder:text-[#635043]/65 focus:border-[#D6AD62] focus:bg-[#FAF5EC] focus:outline-none transition';

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] min-h-screen">
      <EditorialHero
        eyebrow="Planning Studio · Multi-Room Estimator"
        title="Carpet Area Calculator"
        description="Calculate net area, add realistic cutting wastage across multiple rooms, download your planning summary, and request an architectural quotation."
        backgroundImage={DEMO_ASSETS.flooringMaterialSamples.src}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Carpet Calculator' }]}
      />

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Multi-Room Input Workbench */}
          <div className="lg:col-span-7 border border-[#D8C5A5] bg-[#FAF5EC] p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8C5A5] pb-5">
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
                  Step 01 · Room Schedule
                </p>
                <h2 className="mt-1 text-3xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
                  Enter Room Dimensions
                </h2>
              </div>
              <div className="flex items-center gap-3 no-print">
                <div className="flex border border-[#D8C5A5] bg-[#F7F0E5]">
                  {(['ft', 'm'] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => handleGlobalUnit(u)}
                      className={`px-3.5 py-2 text-[9.5px] font-semibold uppercase tracking-[0.2em] cursor-pointer ${
                        globalUnit === u ? 'bg-[#35251C] text-[#F7F0E5]' : 'text-[#635043]'
                      }`}
                    >
                      {u === 'ft' ? 'Feet (ft)' : 'Meters (m)'}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#635043] hover:text-[#35251C] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
            </div>

            {/* Room List */}
            <div className="space-y-4">
              {roomCalculations.map((room, idx) => (
                <div
                  key={room.id}
                  className="border border-[#D8C5A5]/80 bg-[#F7F0E5]/45 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="font-mono text-[10px] text-[#D6AD62]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <input
                        type="text"
                        value={room.label}
                        onChange={(e) => updateRoom(room.id, { label: e.target.value })}
                        placeholder="Room Name"
                        className="bg-transparent border-b border-transparent focus:border-[#D6AD62] text-lg text-[#35251C] focus:outline-none w-full"
                        style={{ fontFamily: 'var(--serif)' }}
                      />
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {room.valid && (
                        <span className="text-[11px] font-mono text-[#5E604C]">
                          {formatArea(room.areaSqFt)} sq ft
                        </span>
                      )}
                      {rooms.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeRoom(room.id)}
                          aria-label={`Remove ${room.label}`}
                          className="p-1 text-[#9F2D2B] hover:opacity-70 cursor-pointer no-print"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <label className="text-[9.5px] uppercase tracking-[0.2em] text-[#635043] space-y-1">
                      <span>Length ({room.unit})</span>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        placeholder="e.g. 16"
                        value={room.length}
                        onChange={(e) => updateRoom(room.id, { length: e.target.value })}
                        className={inputClass}
                      />
                    </label>
                    <label className="text-[9.5px] uppercase tracking-[0.2em] text-[#635043] space-y-1">
                      <span>Width ({room.unit})</span>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        placeholder="e.g. 12"
                        value={room.width}
                        onChange={(e) => updateRoom(room.id, { width: e.target.value })}
                        className={inputClass}
                      />
                    </label>
                    <label className="col-span-2 sm:col-span-1 text-[9.5px] uppercase tracking-[0.2em] text-[#635043] space-y-1">
                      <span>Unit</span>
                      <select
                        value={room.unit}
                        onChange={(e) =>
                          updateRoom(room.id, { unit: e.target.value === 'm' ? 'm' : 'ft' })
                        }
                        className={inputClass}
                      >
                        <option value="ft">Feet (ft)</option>
                        <option value="m">Meters (m)</option>
                      </select>
                    </label>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addRoom}
                className="w-full border border-dashed border-[#D6AD62] bg-transparent py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#35251C] hover:bg-[#EFE6D7]/60 inline-flex items-center justify-center gap-2 transition cursor-pointer no-print"
              >
                <Plus className="w-3.5 h-3.5 text-[#D6AD62]" /> Add Another Room
              </button>
            </div>

            {/* Wastage Allowance */}
            <div className="space-y-3 border-t border-[#D8C5A5] pt-6">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
                Step 02 · Wastage Allowance
              </p>
              <div className="flex flex-wrap gap-2">
                {[0, 5, 10, 15, 20].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setWastage(pct)}
                    className={`px-4 py-2.5 border text-[10px] font-semibold uppercase tracking-[0.18em] transition cursor-pointer ${
                      wastage === pct
                        ? 'border-[#35251C] bg-[#35251C] text-[#F7F0E5]'
                        : 'border-[#D8C5A5] bg-transparent text-[#635043] hover:border-[#D6AD62]'
                    }`}
                  >
                    {pct}%{pct === 10 ? ' · Recommended' : ''}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[#635043]">
                Add 5%–10% for straight rooms, or 10%–15% for patterned broadloom and irregular
                floor plans.
              </p>
            </div>

            {/* Material Selector */}
            <div className="space-y-3 border-t border-[#D8C5A5] pt-6">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
                Step 03 · Select Carpet Finish
              </p>
              <select
                value={selectedCarpetId}
                onChange={(e) => setSelectedCarpetId(e.target.value)}
                className={inputClass}
              >
                {carpetCatalog.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.priceRange ? `(${c.priceRange})` : ''}
                  </option>
                ))}
              </select>

              {selectedCarpet && (
                <div className="flex items-center gap-4 border border-[#D8C5A5] bg-[#F7F0E5]/50 p-3">
                  <img
                    src={selectedCarpet.images[0]}
                    alt={selectedCarpet.name}
                    className="h-16 w-20 object-cover bg-[#D8C5A5]"
                  />
                  <div className="min-w-0">
                    <p
                      className="text-xl text-[#35251C] truncate"
                      style={{ fontFamily: 'var(--serif)' }}
                    >
                      {selectedCarpet.name}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#5E604C]">
                      {selectedCarpet.spaceCategories[0]}
                      {selectedCarpet.priceRange ? ` · ${selectedCarpet.priceRange}` : ''}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Sticky Quotation Summary Panel */}
          <aside
            className="lg:col-span-5 lg:sticky lg:top-28 showroom-surface-dark text-[#F7F0E5] border border-[#D6AD62]/30 p-7 sm:p-10 space-y-7"
            aria-live="polite"
          >
            <div className="space-y-2 border-b border-[#F7F0E5]/12 pb-5">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
                Quotation Estimate
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
                Area &amp; Material Summary
              </h2>
            </div>

            {totals.validCount > 0 ? (
              <div className="space-y-5">
                <div className="space-y-3 border-b border-[#F7F0E5]/12 pb-5 text-xs">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7F0E5]/65">
                      Rooms Included
                    </span>
                    <span className="font-mono text-[#F7F0E5]">{totals.validCount}</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7F0E5]/65">
                      Net Floor Area
                    </span>
                    <span className="font-mono text-[#F7F0E5]">
                      {formatArea(totals.netSqFt)} sq ft ({formatArea(totals.netSqM)} sq m)
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7F0E5]/65">
                      Wastage Allowance (+{wastage}%)
                    </span>
                    <span className="font-mono text-[#D6AD62]">
                      +{formatArea(totals.wastageSqFt)} sq ft
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#D6AD62]">
                    Estimated Order Quantity
                  </p>
                  <p
                    className="text-5xl font-normal text-[#F7F0E5] tabular-nums"
                    style={{ fontFamily: 'var(--serif)' }}
                  >
                    {formatArea(totals.grossSqFt)}{' '}
                    <span className="text-xl text-[#D8C5A5]">sq ft</span>
                  </p>
                  <p className="text-xs font-mono text-[#F7F0E5]/60">
                    {formatArea(totals.grossSqM)} sq m
                  </p>
                </div>

                <div className="border-t border-[#F7F0E5]/12 pt-5 space-y-1.5">
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#F7F0E5]/65">
                    Indicative Material Range
                  </p>
                  {totals.minCost !== null && totals.maxCost !== null ? (
                    <>
                      <p
                        className="text-3xl font-normal text-[#D6AD62] tabular-nums"
                        style={{ fontFamily: 'var(--serif)' }}
                      >
                        {formatCurrency(totals.minCost)}
                        {totals.bounds && totals.bounds.max !== totals.bounds.min
                          ? ` – ${formatCurrency(totals.maxCost)}`
                          : ''}
                      </p>
                      <p className="text-[11px] text-[#F7F0E5]/55 leading-relaxed">
                        Based on {selectedCarpet?.priceRange}. Excludes taxes, underlay, and site
                        installation.
                      </p>
                    </>
                  ) : (
                    <p className="text-2xl text-[#D6AD62]" style={{ fontFamily: 'var(--serif)' }}>
                      Price on Request
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-2 no-print">
                  <button
                    type="button"
                    onClick={handleRequestQuote}
                    className="luxury-btn-light w-full"
                  >
                    Request Formal Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadSummary}
                      className="luxury-btn-outline-light"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="luxury-btn-outline-light"
                    >
                      <Printer className="w-3.5 h-3.5" /> Print
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#F7F0E5]/65 leading-relaxed">
                Enter positive length and width for at least one room to calculate material
                quantities and indicative pricing.
              </p>
            )}

            <div className="flex items-start gap-2.5 text-[11px] text-[#F7F0E5]/55 border-t border-[#F7F0E5]/12 pt-5">
              <Ruler className="w-4 h-4 shrink-0 text-[#D6AD62] mt-0.5" />
              <p className="leading-relaxed">
                Estimates guide initial budgeting. Final roll widths, seam alignment, and site
                quantities are verified on measurement.{' '}
                <Link to="/collections" className="text-[#D6AD62] underline underline-offset-4">
                  Explore collections
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
