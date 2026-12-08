import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bus,
  MapPin,
  Clock,
  Users,
  Armchair,
  Accessibility,
  Navigation,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import CrowdBadge from './CrowdBadge';
import { CROWD_LEVEL_META, getCapacityBreakdown } from '../Services/crowdUtils';

/**
 * Displays detailed upcoming bus card with scheduled vs estimated arrival,
 * sitting/standing passenger counts, accessible seats, capacity bar,
 * expandable route stop breakdown, and direct link to Bus Details.
 */
const BusCard = ({ bus }) => {
  const [expanded, setExpanded] = useState(false);

  const {
    availableSeats,
    availableTotal,
    occupancyPercent,
    projectedNextStopCount,
    canBoardSafely,
  } = getCapacityBreakdown(bus);

  const crowdMeta =
    CROWD_LEVEL_META[bus.crowdLevel] || CROWD_LEVEL_META['Moderate Crowd'];

  return (
    <article className="sb-card p-5 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0f4c81] text-white font-bold text-base tracking-tight">
            {bus.busNumber}
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-slate-900">{bus.routeName}</h3>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                {bus.serviceType}
              </span>
              {bus.serviceStatus && bus.serviceStatus !== 'Running' && (
                <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                  {bus.serviceStatus}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>
                  {bus.origin} to {bus.destination}
                </span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Navigation className="w-3.5 h-3.5 text-[#0d9488]" aria-hidden="true" />
                <span>
                  {bus.distanceFromStopKm} km from {bus.selectedStop || bus.origin}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          {bus.isRecommended && canBoardSafely && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Recommended Option</span>
            </span>
          )}
          <CrowdBadge level={bus.crowdLevel} />
        </div>
      </div>

      {/* Middle Row: Timing & Current Location */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3.5">
        <div className="space-y-0.5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Scheduled vs Estimated
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-slate-900">
              Est. {bus.estimatedArrival}
            </span>
            <span className="text-xs text-slate-500">(Sched. {bus.scheduledArrival})</span>
          </div>
          <p className="text-[11px] text-slate-500">
            Departs {bus.scheduledDeparture} · ~{bus.estimatedTravelMinutes} min trip
          </p>
        </div>

        <div className="space-y-0.5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Sample Location &amp; Traffic
          </span>
          <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
            <Bus className="w-4 h-4 text-[#0f4c81] shrink-0" aria-hidden="true" />
            <span className="truncate">{bus.currentLocation}</span>
          </div>
          <p className="text-[11px] text-slate-600">
            {bus.trafficStatus}
            {bus.trafficDelayMinutes > 0
              ? ` (+${bus.trafficDelayMinutes} min est. delay)`
              : ''}
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700">Capacity Utilization</span>
            <span className="font-bold text-slate-900">
              {bus.currentPassengers} / {bus.permittedCapacity}
            </span>
          </div>
          <div className="sb-capacity-bar-track">
            <div
              className={`sb-capacity-bar-fill ${crowdMeta.barClass}`}
              style={{ width: `${occupancyPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-600">
            {canBoardSafely
              ? `${availableTotal} total passenger spaces remaining`
              : 'At maximum permitted capacity — do not board'}
          </p>
        </div>
      </div>

      {/* Passenger Breakdown Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-lg border border-slate-200/80 px-3 py-2">
          <span className="text-[11px] text-slate-500 block">Sitting / Seats Free</span>
          <div className="flex items-center gap-1.5 mt-0.5 text-sm font-semibold text-slate-900">
            <Armchair className="w-4 h-4 text-[#0f4c81]" aria-hidden="true" />
            <span>
              {bus.sittingPassengers}/{bus.seatingCapacity} ({availableSeats} free)
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200/80 px-3 py-2">
          <span className="text-[11px] text-slate-500 block">Standing Passengers</span>
          <div className="flex items-center gap-1.5 mt-0.5 text-sm font-semibold text-slate-900">
            <Users className="w-4 h-4 text-slate-600" aria-hidden="true" />
            <span>
              {bus.standingPassengers} / {bus.standingCapacity} max
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200/80 px-3 py-2">
          <span className="text-[11px] text-slate-500 block">Accessible Seats</span>
          <div className="flex items-center gap-1.5 mt-0.5 text-sm font-semibold text-slate-900">
            <Accessibility className="w-4 h-4 text-[#0d9488]" aria-hidden="true" />
            <span>
              {bus.accessibleSeatsAvailable} of {bus.accessibleSeatsTotal} free
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200/80 px-3 py-2">
          <span className="text-[11px] text-slate-500 block">Next-Stop Forecast</span>
          <div className="flex items-center gap-1.5 mt-0.5 text-sm font-semibold text-slate-900">
            <Clock className="w-4 h-4 text-slate-600" aria-hidden="true" />
            <span>
              ~{projectedNextStopCount}/{bus.permittedCapacity} pax
            </span>
          </div>
        </div>
      </div>

      {/* Distribution Guidance + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 border-t border-slate-100">
        <p className="text-xs text-slate-600 flex items-start sm:items-center gap-1.5">
          {bus.crowdLevel === 'High Crowd' && (
            <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          )}
          <span>{bus.distributionNote}</span>
        </p>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <span>{expanded ? 'Hide Stops' : 'Quick Stops'}</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <Link
            to={`/bus/${bus.id}`}
            className="inline-flex items-center gap-1 rounded-lg bg-[#eff6ff] px-3 py-1.5 text-xs font-semibold text-[#0f4c81] hover:bg-[#dbeafe] transition-colors"
          >
            <span>Full Details</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {expanded && (
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">
              Intermediate Stops ({(bus.intermediateStops || []).length} stops)
            </span>
            <span>Fleet ID: {bus.fleetCode}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(bus.intermediateStops || []).map((stop, idx, arr) => (
              <div key={stop} className="inline-flex items-center gap-2">
                <span
                  className={`rounded-md px-2.5 py-1 text-xs font-medium border ${
                    idx === 0 || idx === arr.length - 1
                      ? 'bg-white border-slate-300 text-slate-900 font-semibold'
                      : 'bg-white/70 border-slate-200 text-slate-700'
                  }`}
                >
                  {stop}
                </span>
                {idx < arr.length - 1 && (
                  <span className="text-slate-400 text-xs" aria-hidden="true">
                    &rarr;
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export default BusCard;
