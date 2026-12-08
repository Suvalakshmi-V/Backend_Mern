import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Bus,
  Search,
  Home,
  Ticket,
  Compass,
  Shield,
  LogIn,
  LogOut,
  Menu,
  X,
  Radio,
} from 'lucide-react';
import { useAuth } from '../Hooks/useAuth';
import { useBusData } from '../Hooks/useBusData';

/**
 * Responsive application navbar with role-aware navigation and live Socket.IO status.
 */
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { socketConnected, serverConnected, alerts } = useBusData();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#eff6ff] text-[#0f4c81]'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="sb-container">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 text-slate-900 no-underline shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f4c81] text-white shadow-xs">
              <Bus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-tight text-slate-900">SmartBus</span>
              <span className="text-[11px] font-medium text-slate-500 hidden sm:block">
                Smart Crowd Management
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Home</span>
            </NavLink>

            <NavLink to="/search" className={navLinkClass}>
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Search &amp; Compare</span>
            </NavLink>

            {user?.role === 'conductor' && (
              <NavLink to="/conductor" className={navLinkClass}>
                <Ticket className="w-4 h-4" aria-hidden="true" />
                <span>Conductor</span>
              </NavLink>
            )}

            {user?.role === 'driver' && (
              <NavLink to="/driver" className={navLinkClass}>
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Driver</span>
              </NavLink>
            )}

            {user?.role === 'admin' && (
              <>
                <NavLink to="/admin" className={navLinkClass}>
                  <Shield className="w-4 h-4" aria-hidden="true" />
                  <span>Admin</span>
                </NavLink>
                <NavLink to="/conductor" className={navLinkClass}>
                  <Ticket className="w-4 h-4" aria-hidden="true" />
                  <span>Conductor</span>
                </NavLink>
                <NavLink to="/driver" className={navLinkClass}>
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Driver</span>
                </NavLink>
              </>
            )}
          </nav>

          {/* Status + Auth Actions */}
          <div className="flex items-center gap-2">
            <div
              title={
                socketConnected
                  ? 'Connected to real-time Socket.IO stream'
                  : serverConnected
                  ? 'Connected to API'
                  : 'Offline sample preview mode'
              }
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                socketConnected
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              <Radio className="w-3 h-3" aria-hidden="true" />
              <span>{socketConnected ? 'Live Sync' : 'Sample Mode'}</span>
              {alerts.length > 0 && (
                <span className="ml-1 rounded-full bg-amber-100 px-1.5 py-0.2 text-[10px] font-semibold text-amber-800">
                  {alerts.length}
                </span>
              )}
            </div>

            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700">
                  {user.name} · <span className="capitalize text-[#0f4c81] font-semibold">{user.role}</span>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#0f4c81] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0c3d68] transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign In</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-slate-200 py-3 space-y-1">
            <NavLink to="/" end onClick={() => setMobileMenuOpen(false)} className={navLinkClass}>
              <Home className="w-4 h-4" />
              <span>Passenger Home</span>
            </NavLink>
            <NavLink to="/search" onClick={() => setMobileMenuOpen(false)} className={navLinkClass}>
              <Search className="w-4 h-4" />
              <span>Search &amp; Compare</span>
            </NavLink>
            {(user?.role === 'conductor' || user?.role === 'admin') && (
              <NavLink to="/conductor" onClick={() => setMobileMenuOpen(false)} className={navLinkClass}>
                <Ticket className="w-4 h-4" />
                <span>Conductor Dashboard</span>
              </NavLink>
            )}
            {(user?.role === 'driver' || user?.role === 'admin') && (
              <NavLink to="/driver" onClick={() => setMobileMenuOpen(false)} className={navLinkClass}>
                <Compass className="w-4 h-4" />
                <span>Driver Dashboard</span>
              </NavLink>
            )}
            {user?.role === 'admin' && (
              <NavLink to="/admin" onClick={() => setMobileMenuOpen(false)} className={navLinkClass}>
                <Shield className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </NavLink>
            )}

            <div className="pt-2 border-t border-slate-100">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out ({user.role})</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#0f4c81] hover:bg-[#eff6ff]"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In / Role Switch</span>
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
