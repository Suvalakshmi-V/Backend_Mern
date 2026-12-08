import { Bus, ShieldCheck, Info } from 'lucide-react';

/**
 * Application footer with SmartBus positioning and Phase 1 sample-data notice.
 */
const Footer = () => {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="sb-container py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Bus className="w-5 h-5 text-[#0f4c81]" aria-hidden="true" />
              <span className="text-base font-bold text-slate-900">SmartBus</span>
            </div>
            <p className="text-sm text-slate-600">
              Less Crowd. Better Comfort. Smarter Bus Travel.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center text-xs text-slate-500">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 border border-slate-200 px-3 py-1.5">
              <Info className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span>
                GPS, traffic, and door sensor values display sample data until hardware feeds are connected.
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 border border-slate-200 px-3 py-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>Capacity limits enforced for passenger safety</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
