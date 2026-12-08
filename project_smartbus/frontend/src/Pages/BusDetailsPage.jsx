import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bus,
  Clock,
  MapPin,
  Users,
  Armchair,
  Accessibility,
  AlertTriangle,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import CrowdBadge from '../Components/CrowdBadge';
import BusRouteMap from '../Components/BusRouteMap';
import { useBusData } from '../Hooks/useBusData';
import { getCapacityBreakdown, CROWD_LEVEL_META } from '../Services/crowdUtils';
import { apiRequest } from '../Services/apiClient';

/**
 * Dedicated Phase 2 Bus Details Page with route map, timing estimates,
 * capacity metrics, accessible seating, and APC sensor readiness status.
 */
const BusDetailsPage = () => {
  const { id } = useParams();
  const { buses, alerts } = useBusData();
  const [fetchedBus, setFetchedBus] = useState(null);

  const contextBus = buses.find(
    (b) => b.id === id || b.busNumber.toLowerCase() === (id || '').toLowerCase()
  );

  useEffect(() => {
    if (!id) return;
    apiRequest(`/buses/${id}`)
      .then((res) => {
        if (res.bus) setFetchedBus(res.bus);
      })
      .catch(() => {
        // Fallback to BusContext state when API is offline
      });
  }, [id]);

  const bus = contextBus || fetchedBus;

  if (!bus) {
    return (
      <MainLayout>
        <div className="sb-container py-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
            <Bus className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
            <h1 className="text-lg font-bold text-slate-900">Bus Not Found</h1>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f4c81] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Passenger Home</span>
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  const {
    availableSeats,
    availableTotal,
    occupancyPercent,
    projectedNextStopCount,
    canBoardSafely,
  } = getCapacityBreakdown(bus);

  const crowdMeta =
    CROWD_LEVEL_META[bus.crowdLevel] || CROWD_LEVEL_META['Moderate Crowd'];

  const relatedAlerts = alerts.filter(
    (a) => a.busId === bus.id || (a.busNumber || '').includes(bus.busNumber)
  );

  return (
    <MainLayout>
      <div className="sb-container py-6 sm:py-8 space-y-6">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Buses</span>
          </Link>

          <span className="text-xs font-medium text-slate-500">Fleet ID: {bus.fleetCode}</span>
        </div>

        {/* Header Summary Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-xl bg-[#0f4c81] text-white text-lg font-bold">
                {bus.busNumber}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold text-slate-900">{bus.routeName}</h1>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                    {bus.serviceType}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  <span>
                    {bus.origin} to {bus.destination}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {canBoardSafely ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Within Permitted Capacity</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs font-semibold text-red-700">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Maximum Capacity Reached</span>
                </span>
              )}
              <CrowdBadge level={bus.crowdLevel} />
            </div>
          </div>

          {/* Timing & Capacity Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Departure &amp; Scheduled Arrival</span>
              </span>
              <p className="text-base font-bold text-slate-900 mt-1">
                {bus.scheduledDeparture} / {bus.scheduledArrival}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Travel duration: ~{bus.estimatedTravelMinutes} mins
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#0f4c81]" aria-hidden="true" />
                <span>Estimated Arrival (Traffic Adjusted)</span>
              </span>
              <p className="text-base font-bold text-slate-900 mt-1">{bus.estimatedArrival}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {bus.trafficStatus} (+{bus.trafficDelayMinutes} min est.)
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Armchair className="w-3.5 h-3.5 text-[#0f4c81]" aria-hidden="true" />
                <span>Sitting &amp; Standing Breakdown</span>
              </span>
              <p className="text-base font-bold text-slate-900 mt-1">
                {bus.sittingPassengers} sitting · {bus.standingPassengers} standing
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {availableSeats} seats free · {availableTotal} total capacity left
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Accessibility className="w-3.5 h-3.5 text-[#0d9488]" aria-hidden="true" />
                <span>Accessible Priority Seats</span>
              </span>
              <p className="text-base font-bold text-slate-900 mt-1">
                {bus.accessibleSeatsAvailable} of {bus.accessibleSeatsTotal} Available
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Next-stop forecast: ~{projectedNextStopCount}/{bus.permittedCapacity} pax
              </p>
            </div>
          </div>

          {/* Capacity Progress Bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Current Passenger Occupancy ({bus.currentPassengers} of {bus.permittedCapacity})</span>
              </span>
              <span className="font-bold">{occupancyPercent}%</span>
            </div>
            <div className="sb-capacity-bar-track">
              <div
                className={`sb-capacity-bar-fill ${crowdMeta.barClass}`}
                style={{ width: `${occupancyPercent}%` }}
              />
            </div>
          </div>
        </section>

        {/* GPS Route Map */}
        <BusRouteMap bus={bus} />

        {/* APC Sensor Status & Related Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#0f4c81]" aria-hidden="true" />
              <span>Passenger Counting Integration Status</span>
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Door sensor hardware integration is staged for future rollout. Conductor records and sensor counts are compared independently and flagged if they differ.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <span className="text-slate-500 block">Conductor Count</span>
                <span className="text-base font-bold text-slate-900">{bus.currentPassengers}</span>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <span className="text-slate-500 block">Sample Sensor Count</span>
                <span className="text-base font-bold text-slate-900">
                  {bus.sensorPassengerCount ?? bus.currentPassengers}
                </span>
              </div>
            </div>
            {bus.sensorDiscrepancyFlag && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Count discrepancy flagged for verification between conductor tally and door sensor.
                </span>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" aria-hidden="true" />
              <span>Active Bus Alerts ({relatedAlerts.length})</span>
            </h2>
            {relatedAlerts.length > 0 ? (
              <div className="space-y-2.5">
                {relatedAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 space-y-1"
                  >
                    <p className="text-xs font-bold text-slate-900">{alert.title}</p>
                    <p className="text-xs text-slate-600">{alert.description}</p>
                    {alert.alternativeRoute && (
                      <p className="text-[11px] font-medium text-[#0f4c81]">
                        Alternative: {alert.alternativeRoute}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                No active delays, breakdowns, or diversions reported for this bus.
              </p>
            )}
          </section>
        </div>
      </div>
    </MainLayout>
  );
};

export default BusDetailsPage;
