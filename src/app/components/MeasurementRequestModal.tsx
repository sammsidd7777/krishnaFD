import { useEffect, useState, type FormEvent } from 'react';
import { X, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useAppDispatch, useAppSelector } from '../../store';
import { closeMeasurementModal } from '../../store/slices/uiSlice';
import { useCreateMeasurementMutation } from '../../store/api/baseApi';
import { LUXURY_EASE } from './motion/LuxuryMotion';

interface RoomInput {
  roomType: string;
  length: string;
  width: string;
  unit: 'ft' | 'm';
}

export function MeasurementRequestModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.ui.measurementModalOpen);
  const [createMeasurement, { isLoading }] = useCreateMeasurementMutation();

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [flooringRequirement, setFlooringRequirement] = useState('');
  const [location, setLocation] = useState('');
  const [preferredVisitDate, setPreferredVisitDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [unknownMeasurements, setUnknownMeasurements] = useState(false);
  const [rooms, setRooms] = useState<RoomInput[]>([
    { roomType: 'Living Room', length: '', width: '', unit: 'ft' },
  ]);
  const [files, setFiles] = useState<FileList | null>(null);
  const [resultInfo, setResultInfo] = useState<{
    requestId: string;
    totalApproxAreaSqFt?: number;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dispatch(closeMeasurementModal());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, dispatch]);

  const handleClose = () => {
    setResultInfo(null);
    setErrorMsg('');
    dispatch(closeMeasurementModal());
  };

  const addRoom = () => {
    setRooms((prev) => [...prev, { roomType: 'Bedroom', length: '', width: '', unit: 'ft' }]);
  };

  const removeRoom = (idx: number) => {
    setRooms((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateRoom = (idx: number, patch: Partial<RoomInput>) => {
    setRooms((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const formData = new FormData();
      formData.append('customerName', customerName);
      formData.append('mobile', mobile);
      formData.append('email', email);
      formData.append('propertyType', propertyType);
      formData.append('flooringRequirement', flooringRequirement);
      formData.append('location', location);
      formData.append('preferredVisitDate', preferredVisitDate);
      formData.append('preferredTime', preferredTime);
      formData.append('additionalNotes', additionalNotes);
      formData.append('unknownMeasurements', String(unknownMeasurements));
      formData.append('rooms', JSON.stringify(unknownMeasurements ? [] : rooms));
      if (files) {
        Array.from(files).forEach((f) => formData.append('roomImages', f));
      }

      const res = await createMeasurement(formData).unwrap();
      setResultInfo({
        requestId: res?.data?.requestId || 'SUBMITTED',
        totalApproxAreaSqFt: res?.data?.totalApproxAreaSqFt,
      });
    } catch (err: any) {
      setErrorMsg(
        err?.data?.message ||
          'Unable to submit request right now. Please call +91 93191 06111 to schedule a site visit.'
      );
    }
  };

  const inputClass =
    'w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3 py-2 text-sm text-[#35251C] placeholder:text-[#635043]/75 focus:border-[#D6AD62] focus:bg-[#FAF5EC] focus:outline-none transition';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          className="ke-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Room Measurement and Site Visit Request"
        >
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 48 }}
            transition={{ duration: 0.34, ease: LUXURY_EASE }}
            className="ke-sheet-panel md:max-w-2xl border border-[#D6AD62]/45 bg-[#FAF5EC] px-5 pt-4 md:p-9 text-[#35251C] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.5)]"
          >
            <div className="ke-sheet-handle" aria-hidden="true" />
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close measurement request dialog"
              className="absolute right-4 top-4 md:right-5 md:top-5 h-10 w-10 inline-flex items-center justify-center text-[#635043] hover:text-[#35251C] transition cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>

            {resultInfo ? (
              <div className="py-8 text-center space-y-5">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#D6AD62] stroke-[1.4]" />
                <h3
                  className="text-3xl font-normal text-[#35251C]"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  Measurement Request Submitted
                </h3>
                <p className="text-sm text-[#635043]">
                  Reference ID:{' '}
                  <strong className="font-mono text-[#35251C]">{resultInfo.requestId}</strong>
                  {resultInfo.totalApproxAreaSqFt ? (
                    <> · Approx. {resultInfo.totalApproxAreaSqFt} sq ft</>
                  ) : null}
                </p>
                <p className="text-xs text-[#635043] max-w-md mx-auto leading-relaxed">
                  Approximate areas are for planning reference. Final dimensions and material
                  allowances are confirmed during site assessment.
                </p>
                <button type="button" onClick={handleClose} className="luxury-btn-primary">
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
                  On-Site Assessment
                </p>
                <h3
                  className="mt-2 text-3xl font-normal tracking-[-0.02em] text-[#35251C]"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  Schedule Room Measurement
                </h3>

                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  {errorMsg && (
                    <div className="border border-[#9F2D2B]/35 bg-[#9F2D2B]/8 px-3.5 py-2.5 text-xs text-[#7C2422]">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                      placeholder="Mobile Number *"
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value as 'Residential' | 'Commercial')}
                      className={inputClass}
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Flooring Type (e.g. Oak, Tiles)"
                      value={flooringRequirement}
                      onChange={(e) => setFlooringRequirement(e.target.value)}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      required
                      placeholder="Site Address / City *"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-[#635043] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={unknownMeasurements}
                      onChange={(e) => setUnknownMeasurements(e.target.checked)}
                      className="accent-[#35251C]"
                    />
                    I do not have dimensions yet — please measure on site
                  </label>

                  {!unknownMeasurements && (
                    <div className="space-y-2.5 border border-[#D8C5A5] bg-[#F7F0E5]/70 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5E604C]">
                          Approximate Rooms
                        </span>
                        <button
                          type="button"
                          onClick={addRoom}
                          className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#35251C] hover:text-[#5E604C] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add Room
                        </button>
                      </div>
                      {rooms.map((room, idx) => (
                        <div key={idx} className="grid grid-cols-6 sm:grid-cols-12 gap-2 items-center pb-2.5 sm:pb-0 border-b sm:border-b-0 border-[#D8C5A5]/60 last:border-b-0">
                          <input
                            type="text"
                            placeholder="Room Name"
                            value={room.roomType}
                            onChange={(e) => updateRoom(idx, { roomType: e.target.value })}
                            className={`col-span-5 sm:col-span-4 ${inputClass}`}
                          />
                          {rooms.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeRoom(idx)}
                              aria-label="Remove room"
                              className="col-span-1 sm:hidden flex justify-center text-[#9F2D2B] h-9 items-center cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="Length"
                            value={room.length}
                            onChange={(e) => updateRoom(idx, { length: e.target.value })}
                            className={`col-span-2 sm:col-span-3 ${inputClass}`}
                          />
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="Width"
                            value={room.width}
                            onChange={(e) => updateRoom(idx, { width: e.target.value })}
                            className={`col-span-2 sm:col-span-3 ${inputClass}`}
                          />
                          <select
                            value={room.unit}
                            onChange={(e) => updateRoom(idx, { unit: e.target.value as 'ft' | 'm' })}
                            className="col-span-2 sm:col-span-1 border border-[#D8C5A5] bg-[#FAF5EC] px-2 py-2 text-xs text-[#35251C] h-[38px]"
                          >
                            <option value="ft">ft</option>
                            <option value="m">m</option>
                          </select>
                          {rooms.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeRoom(idx)}
                              aria-label="Remove room"
                              className="hidden sm:flex col-span-1 justify-center text-[#9F2D2B] hover:opacity-75 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="date"
                      value={preferredVisitDate}
                      onChange={(e) => setPreferredVisitDate(e.target.value)}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="Preferred Time (e.g. 11 AM)"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className={inputClass}
                    />
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => setFiles(e.target.files)}
                      className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-2.5 py-1.5 text-xs text-[#635043]"
                    />
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Additional site notes..."
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    className={inputClass}
                  />

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="luxury-btn-primary w-full disabled:opacity-60"
                  >
                    {isLoading ? 'Submitting Request…' : 'Confirm Measurement Request'}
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
