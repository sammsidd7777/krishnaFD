import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  useCompleteRegistrationMutation,
  useGetRegistrationStatusQuery,
  useInitiateRegistrationMutation,
} from '../../../store/api/baseApi';
import { useAppDispatch } from '../../../store';
import { setCredentials } from '../../../store/slices/authSlice';

export function AdminRegisterPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { data: statusRes, isLoading: checkingStatus } = useGetRegistrationStatusQuery();
  const [initiateRegistration, { isLoading: initiating }] = useInitiateRegistrationMutation();
  const [completeRegistration, { isLoading: completing }] = useCompleteRegistrationMutation();

  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [emailOtp, setEmailOtp] = useState('');
  const [mobileOtp, setMobileOtp] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const isOpen = statusRes?.data?.initialRegistrationOpen;

  const handleInitiate = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    try {
      const res = await initiateRegistration({ name, email, mobile }).unwrap();
      let msg = res?.message || 'OTPs sent to authorized email and mobile.';
      if (res?.data?.devOtpPreview) {
        msg += ` (Dev OTP Preview — Email: ${res.data.devOtpPreview.emailOtp}, Mobile: ${res.data.devOtpPreview.mobileOtp})`;
      }
      setInfoMsg(msg);
      setStep('otp');
    } catch (err: any) {
      setErrorMsg(err?.data?.message || 'Registration denied or failed.');
    }
  };

  const handleComplete = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const res = await completeRegistration({
        name,
        email,
        mobile,
        password,
        emailOtp,
        mobileOtp,
      }).unwrap();
      dispatch(setCredentials({ token: res.data.token, user: res.data.user }));
      navigate('/admin/dashboard');
    } catch (err: any) {
      setErrorMsg(err?.data?.message || 'OTP verification failed.');
    }
  };

  return (
    <div className="min-h-screen bg-[#17130F] text-[#F7F0E5] flex items-center justify-center p-6">
      <div className="w-full max-w-md border border-[#D6AD62]/35 bg-[#FAF5EC] p-9 text-[#35251C] shadow-2xl">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
          Krishna Enterprises
        </p>
        <h1 className="mt-2 text-3xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
          Initial Admin Registration
        </h1>

        {checkingStatus ? (
          <p className="mt-6 text-xs text-[#635043]">Checking registration status…</p>
        ) : !isOpen ? (
          <div className="mt-6 space-y-4">
            <div className="border border-[#D6AD62]/45 bg-[#F7F0E5] p-4 text-xs text-[#35251C] leading-relaxed">
              Initial administrator registration is closed. Please sign in or request an admin invitation.
            </div>
            <Link to="/admin/login" className="luxury-btn-primary w-full">
              Go to Admin Login
            </Link>
          </div>
        ) : step === 'details' ? (
          <form onSubmit={handleInitiate} className="mt-6 space-y-4">
            <p className="text-xs text-[#635043] leading-relaxed">
              Only the authorized administrator identity can complete initial registration. Email and mobile OTP verification are required.
            </p>
            {errorMsg && (
              <div className="border border-[#9F2D2B]/35 bg-[#9F2D2B]/8 p-3 text-xs text-[#7C2422]">
                {errorMsg}
              </div>
            )}
            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C]"
            />
            <input
              type="email"
              required
              placeholder="Authorized Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C]"
            />
            <input
              type="tel"
              required
              placeholder="Authorized Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C]"
            />
            <button type="submit" disabled={initiating} className="luxury-btn-primary w-full disabled:opacity-60">
              {initiating ? 'Sending OTPs…' : 'Verify Identity & Send OTPs'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleComplete} className="mt-6 space-y-4">
            {infoMsg && (
              <div className="border border-emerald-700/25 bg-emerald-50 p-3 text-xs text-emerald-900">
                {infoMsg}
              </div>
            )}
            {errorMsg && (
              <div className="border border-[#9F2D2B]/35 bg-[#9F2D2B]/8 p-3 text-xs text-[#7C2422]">
                {errorMsg}
              </div>
            )}
            <input
              type="text"
              required
              placeholder="Email OTP"
              value={emailOtp}
              onChange={(e) => setEmailOtp(e.target.value)}
              className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C]"
            />
            <input
              type="text"
              required
              placeholder="Mobile OTP"
              value={mobileOtp}
              onChange={(e) => setMobileOtp(e.target.value)}
              className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C]"
            />
            <input
              type="password"
              required
              minLength={8}
              placeholder="Set Password (min 8 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C]"
            />
            <button type="submit" disabled={completing} className="luxury-btn-primary w-full disabled:opacity-60">
              {completing ? 'Creating Admin…' : 'Complete Registration'}
            </button>
          </form>
        )}

        <div className="mt-6 border-t border-[#D8C5A5] pt-4 text-center">
          <Link to="/admin/login" className="text-[10px] uppercase tracking-[0.2em] text-[#635043] hover:text-[#35251C]">
            Already registered? Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
