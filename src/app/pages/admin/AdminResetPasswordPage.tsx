import { useState, type FormEvent } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router';
import { useResetPasswordMutation } from '../../../store/api/baseApi';

export function AdminResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const [token, setToken] = useState(params.get('token') || '');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const res = await resetPassword({ token, password }).unwrap();
      setSuccessMsg(res?.message || 'Password updated.');
      setTimeout(() => navigate('/admin/login'), 1500);
    } catch (err: any) {
      setErrorMsg(err?.data?.message || 'Failed to reset password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#17130F] text-[#F7F0E5] flex items-center justify-center p-6">
      <div className="w-full max-w-md border border-[#D6AD62]/35 bg-[#FAF5EC] p-9 text-[#35251C] shadow-2xl">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
          Krishna Enterprises
        </p>
        <h1 className="mt-2 text-3xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
          Reset Password
        </h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {errorMsg && (
            <div className="border border-[#9F2D2B]/35 bg-[#9F2D2B]/8 p-3 text-xs text-[#7C2422]">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="border border-emerald-700/25 bg-emerald-50 p-3 text-xs text-emerald-900">
              {successMsg}
            </div>
          )}
          <input
            type="text"
            required
            placeholder="Reset Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C]"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="New Password (min 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-[#D8C5A5] bg-[#F7F0E5]/55 px-3.5 py-2.5 text-sm text-[#35251C]"
          />
          <button type="submit" disabled={isLoading} className="luxury-btn-primary w-full">
            {isLoading ? 'Resetting…' : 'Reset Password'}
          </button>
        </form>
        <div className="mt-5 text-center border-t border-[#D8C5A5] pt-4">
          <Link to="/admin/login" className="text-[10px] uppercase tracking-[0.2em] text-[#635043] hover:text-[#35251C]">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
