import { MapPin, Clock, Navigation, Bus } from 'lucide-react';

/**
 * Displays nearby bus stops with walking distance, served routes,
 * and quick filtering for passengers.
 */
const NearbyStopsSection = ({ stops, selectedStopName, onSelectStop }) => {
  return (
    <section id="nearby-stops-section" aria-label="Nearby Bus Stops" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Nearby Bus Stops</h2>
          <p className="text-xs text-slate-500">
            Select a stop to filter upcoming buses and view estimated walking time.
          </p>
        </div>

        {selectedStopName && (
          <button
            type="button"
            onClick={() => onSelectStop('')}
            className="self-start text-xs font-semibold text-[#0f4c81] hover:underline cursor-pointer"
          >
            Clear stop filter ({selectedStopName})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {stops.map((stop) => {
          const isSelected = selectedStopName === stop.name;

          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => onSelectStop(isSelected ? '' : stop.name)}
              className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#0f4c81] bg-[#eff6ff]/60 ring-2 ring-[#0f4c81]/15'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`rounded-lg p-2 shrink-0 ${
                      isSelected ? 'bg-[#0f4c81] text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 truncate">
                      {stop.name}
                    </h3>
                    <p className="text-xs text-slate-500 truncate">{stop.area}</p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>{stop.distanceMeters} m ({stop.walkingMinutes} min walk)</span>
                </span>
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 flex-wrap">
                  <Bus className="w-3.5 h-3.5 text-slate-400 mr-0.5" aria-hidden="true" />
                  {stop.routes.slice(0, 3).map((route) => (
                    <span
                      key={route}
                      className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700"
                    >
                      {route}
                    </span>
                  ))}
                  {stop.routes.length > 3 && (
                    <span className="text-[11px] text-slate-500">
                      +{stop.routes.length - 3}
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 shrink-0">
                  <Clock className="w-3 h-3 text-slate-400" aria-hidden="true" />
                  {stop.nextDeparture}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default NearbyStopsSection;
