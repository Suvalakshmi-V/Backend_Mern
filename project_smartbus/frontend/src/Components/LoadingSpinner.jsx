import { Loader2 } from 'lucide-react';

/**
 * Suspense fallback loader for lazy-loaded SmartBus pages.
 */
const LoadingSpinner = ({ label = 'Loading SmartBus view...' }) => {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-600">
      <Loader2 className="w-7 h-7 animate-spin text-[#0f4c81]" aria-hidden="true" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
};

export default LoadingSpinner;
