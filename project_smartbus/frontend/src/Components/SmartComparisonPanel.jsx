import { ArrowLeftRight, Armchair, Accessibility, Clock, Info, Users } from 'lucide-react';
import CrowdBadge from './CrowdBadge';
import { CROWD_LEVEL_META, getCapacityBreakdown } from '../Services/crowdUtils';

/**
 * Compares multiple buses travelling toward the same destination around the same time,
 * illustrating SmartBus passenger distribution without forcing passenger choices.
 */
const SmartComparisonPanel = ({ corridorTitle, buses, onSelectBus }) => {
  if (!buses || buses.length < 2) {
    return null;
  }

  return (
    <section
      id="distribution-section"
      aria-label="Smart Passenger Distribution Comparison"
      className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden"
    >
      <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0f4c81]">
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Smart Passenger Distribution</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            {corridorTitle} — Compare Crowd Levels Across {buses.length} Buses
          </h2>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600">
          <Info className="w-3.5 h-3.5 text-[#0f4c81] shrink-0" aria-hidden="true" />
          <span>Choose a less crowded bus for seated comfort and safer travel.</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        {buses.map((bus) => {
          const { availableSeats, availableTotal, occupancyPercent, canBoardSafely } =
            getCapacityBreakdown(bus);
          const crowdMeta =
            CROWD_LEVEL_META[bus.crowdLevel] || CROWD_LEVEL_META['Moderate Crowd'];

          return (
            <div
              key={bus.id}
              className={`p-4 flex flex-col justify-between gap-3 transition-colors ${
                bus.isRecommended ? 'bg-emerald-50/25' : 'bg-white'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center rounded-md bg-slate-900 px-2 py-0.5 text-sm font-bold text-white">
                        {bus.busNumber}
                      </span>
                      {bus.isRecommended && canBoardSafely && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                          Comfort Pick
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                      {bus.serviceType}
                    </p>
                  </div>

                  <CrowdBadge level={bus.crowdLevel} size="sm" />
                </div>

                {/* Timing Comparison */}
                <div className="rounded-lg bg-slate-50 border border-slate-100 p-2.5 space-y-1 text-xs">
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>Scheduled:</span>
                    </span>
                    <span className="font-medium text-slate-800">{bus.scheduledArrival}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Estimated Arrival:</span>
                    <span className="font-semibold text-slate-900">{bus.estimatedArrival}</span>
                  </div>
                </div>

                {/* Capacity Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 text-slate-600">
                      <Users className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>Occupancy</span>
                    </span>
                    <span className="font-semibold text-slate-900">
                      {bus.currentPassengers}/{bus.permittedCapacity} ({occupancyPercent}%)
                    </span>
                  </div>
                  <div className="sb-capacity-bar-track">
                    <div
                      className={`sb-capacity-bar-fill ${crowdMeta.barClass}`}
                      style={{ width: `${occupancyPercent}%` }}
                    />
                  </div>
                </div>

                {/* Seat and Accessible Info */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-2">
                    <span className="text-[11px] text-slate-500 block">Seats Free</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-900 mt-0.5">
                      <Armchair className="w-3.5 h-3.5 text-[#0f4c81]" aria-hidden="true" />
                      <span>{availableSeats} seats</span>
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-2">
                    <span className="text-[11px] text-slate-500 block">Accessible</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-900 mt-0.5">
                      <Accessibility className="w-3.5 h-3.5 text-[#0d9488]" aria-hidden="true" />
                      <span>{bus.accessibleSeatsAvailable} free</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-600">
                  {availableTotal} total capacity left
                </span>
                {onSelectBus && (
                  <button
                    type="button"
                    onClick={() => onSelectBus(bus.busNumber)}
                    className="text-xs font-semibold text-[#0f4c81] hover:underline cursor-pointer"
                  >
                    Inspect
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SmartComparisonPanel;
