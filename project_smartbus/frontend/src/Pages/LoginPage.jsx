import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogIn, UserPlus, ShieldCheck, AlertCircle, Bus } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import { useAuth } from '../Hooks/useAuth';

const DEMO_ACCOUNTS = [
  { role: 'Passenger', email: 'passenger@smartbus.in', path: '/' },
  { role: 'Conductor', email: 'conductor@smartbus.in', path: '/conductor' },
  { role: 'Driver', email: 'driver@smartbus.in', path: '/driver' },
  { role: 'Admin', email: 'admin@smartbus.in', path: '/admin' },
];

/**
 * Role-based sign-in and passenger registration page.
 */
const LoginPage = () => {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const { login, register, authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectByRole = (role) => {
    if (location.state?.from) return location.state.from;
    if (role === 'conductor') return '/conductor';
    if (role === 'driver') return '/driver';
    if (role === 'admin') return '/admin';
    return '/';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    try {
      const signedInUser =
        mode === 'login'
          ? await login(email, password)
          : await register(name, email, password);
      navigate(redirectByRole(signedInUser.role), { replace: true });
    } catch (err) {
      setLocalError(err.message || 'Authentication failed. Ensure the SmartBus backend server is running.');
    }
  };

  const handleDemoFill = (demoEmail) => {
    setMode('login');
    setEmail(demoEmail);
    setPassword('smartbus123');
    setLocalError('');
  };

  return (
    <MainLayout>
      <div className="sb-container py-10">
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl shadow-xs p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f4c81] text-white">
              <Bus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                {mode === 'login' ? 'Sign In to SmartBus' : 'Create Passenger Account'}
              </h1>
              <p className="text-xs text-slate-500">
                Access Passenger, Conductor, Driver, or Admin portals
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 rounded-lg border border-slate-200 p-1 bg-slate-50 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded-md py-2 cursor-pointer ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`rounded-md py-2 cursor-pointer ${
                mode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Passenger Sign Up
            </button>
          </div>

          {localError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{localError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0f4c81] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@smartbus.in"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0f4c81] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0f4c81] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f4c81] py-2.5 text-sm font-semibold text-white hover:bg-[#0c3d68] disabled:opacity-60 cursor-pointer"
            >
              {mode === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>{authLoading ? 'Signing In...' : 'Sign In'}</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>{authLoading ? 'Creating Account...' : 'Create Account'}</span>
                </>
              )}
            </button>
          </form>

          {/* Sample Evaluation Accounts */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0f4c81]" aria-hidden="true" />
              <span>Sample Role Credentials (Password: smartbus123)</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acct) => (
                <button
                  key={acct.role}
                  type="button"
                  onClick={() => handleDemoFill(acct.email)}
                  className="text-left rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 hover:border-[#0f4c81] hover:bg-[#eff6ff] transition-colors cursor-pointer"
                >
                  <span className="block text-xs font-bold text-slate-900">{acct.role}</span>
                  <span className="block text-[11px] text-slate-500 truncate">{acct.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default LoginPage;
