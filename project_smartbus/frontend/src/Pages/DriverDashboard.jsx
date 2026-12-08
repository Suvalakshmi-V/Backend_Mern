import { useState, useEffect, useMemo } from 'react';
import {
  Bus,
  Clock,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  Navigation,
} from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import { apiRequest } from '../Services/apiClient';
import { useBusData } from '../Hooks/useBusData';

const TRIP_STATUS_OPTIONS = [
  { value: 'in_progress', serviceStatus: 'Running', label: 'Start / Running On Route' },
  { value: 'delayed', serviceStatus: 'Delayed', label: 'Delayed in Traffic' },
  { value: 'diverted', serviceStatus: 'Diverted', label: 'Route Diverted' },
  { value: 'breakdown', serviceStatus: 'Breakdown', label: 'Bus Breakdown' },
  { value: 'completed', serviceStatus: 'Running', label: 'End / Trip Completed' },
];

/**
 * Phase 3 Driver Dashboard:
 * Kept minimal and high-contrast so operational updates are performed safely when stopped.
 */
const DriverDashboard = () => {
  const { buses, upsertBusLocally } = useBusData();
  const [fetchedBus, setFetchedBus] = useState(null);
  const [issueType, setIssueType] = useState('traffic_delay');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [delayMinutes, setDelayMinutes] = useState(5);
  const [alternativeRoute, setAlternativeRoute] = useState('');
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/driver/assigned-bus')
      .then((res) => {
        if (active) setFetchedBus(res.bus);
      })
      .catch((err) => {
        if (active) setErrorMsg(err.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const assignedBus = useMemo(() => {
    if (!fetchedBus) return null;
    return buses.find((b) => b.id === fetchedBus.id) || fetchedBus;
  }, [buses, fetchedBus]);

  const setAssignedBus = setFetchedBus;

  const handleStatusChange = async (option) => {
    if (!assignedBus) return;
    setFeedback('');
    setErrorMsg('');
    try {
      const res = await apiRequest('/driver/trip-status', {
        method: 'PATCH',
        body: JSON.stringify({
          busId: assignedBus.id,
          tripStatus: option.value,
          serviceStatus: option.serviceStatus,
          ...(option.value === 'completed' ? { routeProgressPercent: 100 } : {}),
        }),
      });
      setAssignedBus(res.bus);
      upsertBusLocally(res.bus);
      setFeedback(`Trip status updated to "${option.label}".`);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleStopProgressUpdate = async (stopName, index, total) => {
    if (!assignedBus) return;
    setFeedback('');
    setErrorMsg('');
    const progress = total > 1 ? Math.round((index / (total - 1)) * 100) : 0;
    try {
      const res = await apiRequest('/driver/trip-status', {
        method: 'PATCH',
        body: JSON.stringify({
          busId: assignedBus.id,
          currentLocation: stopName,
          routeProgressPercent: progress,
        }),
      });
      setAssignedBus(res.bus);
      upsertBusLocally(res.bus);
      setFeedback(`Location updated to ${stopName} (${progress}% route progress).`);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleReportIssue = async (e) => {
    e.preventDefault();
    if (!assignedBus) return;
    setFeedback('');
    setErrorMsg('');
    try {
      const res = await apiRequest('/driver/report-issue', {
        method: 'POST',
        body: JSON.stringify({
          busId: assignedBus.id,
          issueType,
          title,
          description,
          delayMinutes: Number(delayMinutes),
          alternativeRoute,
        }),
      });
      setAssignedBus(res.bus);
      upsertBusLocally(res.bus);
      setTitle('');
      setDescription('');
      setAlternativeRoute('');
      setFeedback('Issue reported and live alert broadcasted to passengers.');
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <MainLayout>
      <div className="sb-container py-6 sm:py-8 space-y-6">
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-amber-900">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
          <span>
            <strong>Driving Safety Notice:</strong> Perform trip updates and issue reports only when the bus is safely stopped.
          </span>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        {feedback && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        {assignedBus && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Bus className="w-3.5 h-3.5 text-[#0f4c81]" />
                  <span>Assigned Bus</span>
                </span>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  Bus {assignedBus.busNumber} ({assignedBus.fleetCode})
                </p>
                <p className="text-xs text-slate-600">{assignedBus.routeName}</p>
              </div>

              <div>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0f4c81]" />
                  <span>Scheduled Departure / Arrival</span>
                </span>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {assignedBus.scheduledDeparture} &rarr; {assignedBus.scheduledArrival}
                </p>
                <p className="text-xs text-slate-600">
                  Est. Arrival: {assignedBus.estimatedArrival}
                </p>
              </div>

              <div>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 text-[#0d9488]" />
                  <span>Current Service Status</span>
                </span>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {assignedBus.serviceStatus}
                </p>
                <p className="text-xs text-slate-600">
                  {assignedBus.trafficStatus} ({assignedBus.trafficDelayMinutes} min delay)
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Simple Trip Status Controls */}
              <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <h2 className="text-base font-bold text-slate-900">Quick Trip Status Update</h2>
                <div className="grid grid-cols-1 gap-2.5">
                  {TRIP_STATUS_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleStatusChange(option)}
                      className={`w-full text-left rounded-xl border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                        assignedBus.tripStatus === option.value
                          ? 'border-[#0f4c81] bg-[#eff6ff] text-[#0f4c81]'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <span className="block text-xs font-semibold text-slate-700">
                    Update Current Stop (Sample Route Progress: {assignedBus.routeProgressPercent}%)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(assignedBus.intermediateStops || []).map((stop, idx, arr) => (
                      <button
                        key={stop}
                        type="button"
                        onClick={() => handleStopProgressUpdate(stop, idx, arr.length)}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                          assignedBus.currentLocation === stop
                            ? 'border-[#0f4c81] bg-[#0f4c81] text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {stop}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Issue / Delay / Breakdown Reporting */}
              <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600" aria-hidden="true" />
                  <span>Report Delay, Breakdown, or Route Issue</span>
                </h2>

                <form onSubmit={handleReportIssue} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Issue Type
                      </label>
                      <select
                        value={issueType}
                        onChange={(e) => setIssueType(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        <option value="traffic_delay">Traffic Delay</option>
                        <option value="route_diversion">Route Diversion</option>
                        <option value="breakdown">Bus Breakdown</option>
                        <option value="cancellation">Trip Cancellation</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Estimated Delay (Minutes)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={120}
                        value={delayMinutes}
                        onChange={(e) => setDelayMinutes(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Alert Summary
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Heavy congestion near Guindy Flyover"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Details for Passengers &amp; Control Room
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe impact or instructions..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Alternative Route (Optional)
                    </label>
                    <input
                      type="text"
                      value={alternativeRoute}
                      onChange={(e) => setAlternativeRoute(e.target.value)}
                      placeholder="e.g. Diverted via Sardar Patel Road"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0f4c81] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0c3d68] cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>Broadcast Operational Alert</span>
                  </button>
                </form>
              </section>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default DriverDashboard;
