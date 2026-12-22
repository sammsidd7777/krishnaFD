import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  useAdminLoginMutation,
  useAgentLoginMutation,
  useForgotPasswordMutation,
  useGetRegistrationStatusQuery,
} from '../../../store/api/baseApi';
import { useAppDispatch } from '../../../store';
import { setCredentials } from '../../../store/slices/authSlice';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { data: regStatus } = useGetRegistrationStatusQuery();
  const [adminLogin, { isLoading: adminLoading }] = useAdminLoginMutation();
  const [agentLogin, { isLoading: agentLoading }] = useAgentLoginMutation();
  const [forgotPassword, { isLoading: forgotLoading }] = useForgotPasswordMutation();

  const [mode, setMode] = useState<'admin' | 'agent' | 'forgot'>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setMessage('');

    try {
      if (mode === 'forgot') {
        const res = await forgotPassword({ email }).unwrap();
        setMessage(res?.message || 'Password reset instructions sent if the account exists.');
        return;
      }

      const res =
        mode === 'admin'
          ? await adminLogin({ email, password }).unwrap()
          : await agentLogin({ email, password }).unwrap();

      dispatch(setCredentials({ token: res.data.token, user: res.data.user }));
      navigate('/admin/dashboard');
    } catch (err: any) {
      setErrorMsg(err?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#17130F] text-[#F7F0E5] flex items-center justify-center p-6">
      <div className="w-full max-w-md border border-[#D6AD62]/35 bg-[#FAF5EC] p-9 text-[#35251C] shadow-2xl">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
          Krishna Enterprises · Studio Portal
        </p>
        <h1 className="mt-2 text-3xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
          {mode === 'forgot'
            ? 'Reset Admin Password'
            : mode === 'agent'
              ? 'Agent Portal Login'
              : 'Admin Panel Login'}
        </h1>

        <div className="mt-5 flex gap-2 text-[10px] uppercase tracking-[0.2em]">
          <button
            type="button"
            onClick={() => {
              setMode('admin');
              setErrorMsg('');
              setMessage('');
            }}
            className={`px-4 py-2 border font-semibold transition cursor-pointer ${
              mode === 'admin'
                ? 'border-[#35251C] bg-[#35251C] text-[#F7F0E5]'
                : 'border-[#D8C5A5] bg-transparent text-[#635043]'
            }`}
          >
            Admin
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('agent');
              setErrorMsg('');
              setMessage('');
            }}
            className={`px-4 py-2 border font-semibold transition cursor-pointer ${
              mode === 'agent'
                ? 'border-[#35251C] bg-[#35251C] text-[#F7F0E5]'
                : 'border-[#D8C5A5] bg-transparent text-[#635043]'
            }`}
          >
            Agent
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {errorMsg && (
            <div className="border border-[#9F2D2B]/35 bg-[#9F2D2B]/8 p-3 text-xs text-[#7C2422]">
              {errorMsg}
            </div>
          )}
          {message && (
            <div className="border border-emerald-700/25 bg-emerald-50 p-3 text-xs text-emerald-900">
              {message}
            </div>
          )}

          <div>
            <label className="block text-[9.5px] uppercase tracking-[0.2em] text-[#635043] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C] focus:border-[#D6AD62] focus:bg-[#FAF5EC] focus:outline-none"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <label className="block text-[9.5px] uppercase tracking-[0.2em] text-[#635043] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C] focus:border-[#D6AD62] focus:bg-[#FAF5EC] focus:outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={adminLoading || agentLoading || forgotLoading}
            className="luxury-btn-primary w-full disabled:opacity-60"
          >
            {mode === 'forgot'
              ? 'Send Reset Link'
              : adminLoading || agentLoading
                ? 'Signing in…'
                : 'Sign In'}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-xs text-[#635043]">
          {mode !== 'forgot' ? (
            <button
              type="button"
              onClick={() => setMode('forgot')}
              className="hover:text-[#35251C] cursor-pointer"
            >
              Forgot password?
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMode('admin')}
              className="hover:text-[#35251C] cursor-pointer"
            >
              Back to login
            </button>
          )}

          {regStatus?.data?.initialRegistrationOpen && (
            <Link to="/admin/register" className="text-[#5E604C] hover:underline">
              Initial Admin Registration
            </Link>
          )}
        </div>

        <div className="mt-6 border-t border-[#D8C5A5] pt-4 text-center">
          <Link to="/" className="text-[10px] uppercase tracking-[0.2em] text-[#635043] hover:text-[#35251C]">
            ← Return to Digital Showroom
          </Link>
        </div>
      </div>
    </div>
  );
}
