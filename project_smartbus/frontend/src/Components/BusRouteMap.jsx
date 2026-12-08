import { MapPin, Navigation, Info } from 'lucide-react';

/**
 * Clean SVG route progress & sample GPS map visualization.
 * Explicitly indicates when sample location data is displayed before GPS hardware is connected.
 */
const BusRouteMap = ({ bus }) => {
  const stops = bus.intermediateStops || [bus.origin, bus.destination];
  const progress = Math.max(0, Math.min(100, Number(bus.routeProgressPercent ?? 20)));
  const isSimulated = bus.isSimulated !== false && bus.gpsStatus !== 'hardware_connected';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Navigation className="w-4 h-4 text-[#0f4c81]" aria-hidden="true" />
            <span>Route Progress &amp; Location Tracker</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Current position: <span className="font-semibold text-slate-700">{bus.currentLocation}</span> ({progress}% complete)
          </p>
        </div>

        <span
          className={`self-start inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
            isSimulated
              ? 'border-amber-200 bg-amber-50 text-amber-800'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          <Info className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isSimulated ? 'Sample GPS Data (Hardware Ready)' : 'Live GPS Connected'}</span>
        </span>
      </div>

      {/* Horizontal Route Corridor Visualization */}
      <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 overflow-x-auto">
        <div className="min-w-[540px] space-y-4">
          <div className="relative pt-6 pb-2">
            {/* Base track */}
            <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0f4c81] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Bus marker */}
            <div
              className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${progress}%` }}
            >
              <span className="rounded-md bg-[#0f4c81] px-2 py-0.5 text-[10px] font-bold text-white shadow-xs whitespace-nowrap">
                Bus {bus.busNumber}
              </span>
              <span className="h-2.5 w-0.5 bg-[#0f4c81]" />
            </div>
          </div>

          {/* Stop nodes */}
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${stops.length}, minmax(0, 1fr))` }}>
            {stops.map((stop, idx) => {
              const stopPercent = stops.length > 1 ? (idx / (stops.length - 1)) * 100 : 0;
              const passed = progress >= stopPercent;
              return (
                <div key={stop} className="flex flex-col items-center text-center gap-1">
                  <MapPin
                    className={`w-4 h-4 ${passed ? 'text-[#0f4c81]' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[11px] leading-tight ${
                      passed ? 'font-semibold text-slate-900' : 'text-slate-500'
                    }`}
                  >
                    {stop}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Coordinates: {Number(bus.latitude ?? 13.0067).toFixed(4)}, {Number(bus.longitude ?? 80.2565).toFixed(4)}
        </span>
        <span>Distance to {bus.selectedStop || bus.origin}: {bus.distanceFromStopKm} km</span>
      </div>
    </div>
  );
};

export default BusRouteMap;
