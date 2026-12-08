import { useState, useEffect, useCallback } from 'react';
import {
  Bus,
  Users,
  AlertTriangle,
  ShieldCheck,
  PlusCircle,
  CheckCircle2,
  Cpu,
  Trash2,
  Pencil,
  Route as RouteIcon,
} from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import CrowdBadge from '../Components/CrowdBadge';
import { apiRequest } from '../Services/apiClient';
import { useBusData } from '../Hooks/useBusData';

/**
 * Phase 3 Admin Dashboard:
 * Manage fleet buses, permitted capacities, active crowd monitoring,
 * bus alerts, APC sensor discrepancy verification, and application users.
 */
const AdminDashboard = () => {
  const { refreshData } = useBusData();
  const [overview, setOverview] = useState(null);
  const [newBusNumber, setNewBusNumber] = useState('');
  const [newOrigin, setNewOrigin] = useState('Adyar Signal');
  const [newDestination, setNewDestination] = useState('T. Nagar');
  const [newSeating, setNewSeating] = useState(42);
  const [newStanding, setNewStanding] = useState(18);
  const [alertBusNumber, setAlertBusNumber] = useState('47A');
  const [alertTitle, setAlertTitle] = useState('');
  const [alertDesc, setAlertDesc] = useState('');
  const [editingBus, setEditingBus] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const loadOverview = useCallback(async () => {
    try {
      const res = await apiRequest('/admin/overview');
      setOverview(res);
    } catch (err) {
      setErrorMsg(err.message);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest('/admin/overview')
      .then((res) => {
        if (active) setOverview(res);
      })
      .catch((err) => {
        if (active) setErrorMsg(err.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCreateBus = async (e) => {
    e.preventDefault();
    setFeedback('');
    setErrorMsg('');
    try {
      await apiRequest('/buses', {
        method: 'POST',
        body: JSON.stringify({
          busNumber: newBusNumber.trim(),
          origin: newOrigin.trim(),
          destination: newDestination.trim(),
          seatingCapacity: Number(newSeating),
          standingCapacity: Number(newStanding),
        }),
      });
      setNewBusNumber('');
      setFeedback('New bus added to fleet schedule.');
      await Promise.all([loadOverview(), refreshData()]);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleDeleteBus = async (busId) => {
    setFeedback('');
    try {
      await apiRequest(`/buses/${busId}`, { method: 'DELETE' });
      setFeedback('Bus removed from fleet.');
      await Promise.all([loadOverview(), refreshData()]);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleSaveBusEdit = async (e) => {
    e.preventDefault();
    if (!editingBus) return;
    setFeedback('');
    setErrorMsg('');
    try {
      await apiRequest(`/buses/${editingBus.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          seatingCapacity: Number(editingBus.seatingCapacity),
          standingCapacity: Number(editingBus.standingCapacity),
          scheduledDeparture: editingBus.scheduledDeparture,
          scheduledArrival: editingBus.scheduledArrival,
          estimatedArrival: editingBus.estimatedArrival,
        }),
      });
      setEditingBus(null);
      setFeedback(`Updated capacity and schedule for Bus ${editingBus.busNumber}.`);
      await Promise.all([loadOverview(), refreshData()]);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleVerifySensor = async (busId) => {
    setFeedback('');
    try {
      await apiRequest(`/admin/sensor-verify/${busId}`, { method: 'PATCH' });
      setFeedback('APC sensor discrepancy marked as verified.');
      await Promise.all([loadOverview(), refreshData()]);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleCreateAlert = async (e) => {
    e.preventDefault();
    setFeedback('');
    try {
      await apiRequest('/admin/alerts', {
        method: 'POST',
        body: JSON.stringify({
          busNumber: alertBusNumber,
          title: alertTitle,
          description: alertDesc,
          severity: 'warning',
          issueType: 'traffic_delay',
        }),
      });
      setAlertTitle('');
      setAlertDesc('');
      setFeedback('Service alert published to passengers.');
      await Promise.all([loadOverview(), refreshData()]);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleResolveAlert = async (alertId) => {
    try {
      await apiRequest(`/admin/alerts/${alertId}/resolve`, { method: 'PATCH' });
      await Promise.all([loadOverview(), refreshData()]);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleToggleUserStatus = async (user) => {
    try {
      await apiRequest(`/admin/users/${user.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: !user.isActive }),
      });
      await loadOverview();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const metrics = overview?.metrics;

  return (
    <MainLayout>
      <div className="sb-container py-6 sm:py-8 space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Admin Control Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Manage buses, routes, permitted passenger capacities, alerts, APC verification flags, and users.
          </p>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        {feedback && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {metrics && (
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Bus className="w-3.5 h-3.5 text-[#0f4c81]" />
                <span>Active Buses</span>
              </span>
              <p className="text-xl font-bold text-slate-900 mt-1">
                {metrics.activeBuses} / {metrics.totalBuses}
              </p>
              <p className="text-[11px] text-slate-500">
                Low: {metrics.crowdBreakdown.low} · Mod: {metrics.crowdBreakdown.moderate} · High:{' '}
                {metrics.crowdBreakdown.high}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#0f4c81]" />
                <span>Fleet Occupancy</span>
              </span>
              <p className="text-xl font-bold text-slate-900 mt-1">
                {metrics.totalPassengers} / {metrics.totalCapacity}
              </p>
              <p className="text-[11px] text-slate-500">Total passengers across fleet</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>Active Alerts</span>
              </span>
              <p className="text-xl font-bold text-slate-900 mt-1">{metrics.activeAlerts}</p>
              <p className="text-[11px] text-slate-500">Broadcasted to passengers</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5 text-[#0d9488]" />
                <span>Sensor Verification Flags</span>
              </span>
              <p className="text-xl font-bold text-slate-900 mt-1">
                {metrics.pendingSensorFlags}
              </p>
              <p className="text-[11px] text-slate-500">Pending count reconciliation</p>
            </div>
          </section>
        )}

        {/* Fleet Table + Add Bus */}
        {overview && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900">
                Fleet Crowd &amp; Sensor Monitor
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-3 font-semibold">Bus</th>
                      <th className="py-2 pr-3 font-semibold">Route</th>
                      <th className="py-2 pr-3 font-semibold">Load / Cap.</th>
                      <th className="py-2 pr-3 font-semibold">Crowd</th>
                      <th className="py-2 pr-3 font-semibold">APC Sensor</th>
                      <th className="py-2 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {overview.buses.map((bus) => (
                      <tr key={bus.id}>
                        <td className="py-2.5 pr-3 font-bold text-slate-900">{bus.busNumber}</td>
                        <td className="py-2.5 pr-3 text-slate-600">{bus.routeName}</td>
                        <td className="py-2.5 pr-3 font-semibold">
                          {bus.currentPassengers}/{bus.permittedCapacity}
                        </td>
                        <td className="py-2.5 pr-3">
                          <CrowdBadge level={bus.crowdLevel} size="sm" />
                        </td>
                        <td className="py-2.5 pr-3">
                          {bus.sensorDiscrepancyFlag ? (
                            <button
                              type="button"
                              onClick={() => handleVerifySensor(bus.id)}
                              className="rounded bg-amber-100 px-2 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-200 cursor-pointer"
                            >
                              Verify ({bus.sensorPassengerCount} vs {bus.currentPassengers})
                            </button>
                          ) : (
                            <span className="text-emerald-700 font-medium">Matched</span>
                          )}
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingBus({
                                id: bus.id,
                                busNumber: bus.busNumber,
                                seatingCapacity: bus.seatingCapacity,
                                standingCapacity: bus.standingCapacity,
                                scheduledDeparture: bus.scheduledDeparture,
                                scheduledArrival: bus.scheduledArrival,
                                estimatedArrival: bus.estimatedArrival,
                              })
                            }
                            aria-label={`Edit bus ${bus.busNumber}`}
                            className="rounded p-1 text-slate-400 hover:text-[#0f4c81] hover:bg-[#eff6ff] cursor-pointer mr-1"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteBus(bus.id)}
                            aria-label={`Delete bus ${bus.busNumber}`}
                            className="rounded p-1 text-slate-400 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {editingBus && (
                <form
                  onSubmit={handleSaveBusEdit}
                  className="mt-3 rounded-xl border border-[#0f4c81]/30 bg-[#eff6ff]/40 p-3.5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-900">
                      Edit Bus {editingBus.busNumber} Capacity &amp; Schedule
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingBus(null)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                        Seats
                      </label>
                      <input
                        type="number"
                        min={10}
                        value={editingBus.seatingCapacity}
                        onChange={(e) =>
                          setEditingBus((prev) => ({ ...prev, seatingCapacity: e.target.value }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                        Standing
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={editingBus.standingCapacity}
                        onChange={(e) =>
                          setEditingBus((prev) => ({ ...prev, standingCapacity: e.target.value }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                        Departure
                      </label>
                      <input
                        type="text"
                        value={editingBus.scheduledDeparture}
                        onChange={(e) =>
                          setEditingBus((prev) => ({ ...prev, scheduledDeparture: e.target.value }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                        Sched. Arrival
                      </label>
                      <input
                        type="text"
                        value={editingBus.scheduledArrival}
                        onChange={(e) =>
                          setEditingBus((prev) => ({ ...prev, scheduledArrival: e.target.value }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full rounded bg-[#0f4c81] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0c3d68] cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </section>

            <section className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-[#0f4c81]" />
                <span>Add Bus to Fleet</span>
              </h2>
              <form onSubmit={handleCreateBus} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Bus Number
                  </label>
                  <input
                    type="text"
                    required
                    value={newBusNumber}
                    onChange={(e) => setNewBusNumber(e.target.value)}
                    placeholder="e.g. 23C"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Origin
                    </label>
                    <input
                      type="text"
                      required
                      value={newOrigin}
                      onChange={(e) => setNewOrigin(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Destination
                    </label>
                    <input
                      type="text"
                      required
                      value={newDestination}
                      onChange={(e) => setNewDestination(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Seating Cap.
                    </label>
                    <input
                      type="number"
                      min={10}
                      value={newSeating}
                      onChange={(e) => setNewSeating(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Standing Cap.
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={newStanding}
                      onChange={(e) => setNewStanding(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#0f4c81] py-2 text-xs font-semibold text-white hover:bg-[#0c3d68] cursor-pointer"
                >
                  Create Bus &amp; Schedule
                </button>
              </form>
            </section>
          </div>
        )}

        {/* Service Alerts & User Management */}
        {overview && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Manage Service Alerts</h2>

              <form onSubmit={handleCreateAlert} className="space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    value={alertBusNumber}
                    onChange={(e) => setAlertBusNumber(e.target.value)}
                    placeholder="Bus #"
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    required
                    value={alertTitle}
                    onChange={(e) => setAlertTitle(e.target.value)}
                    placeholder="Alert title"
                    className="col-span-2 rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={alertDesc}
                    onChange={(e) => setAlertDesc(e.target.value)}
                    placeholder="Alert details for passengers..."
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0f4c81] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Publish
                  </button>
                </div>
              </form>

              <div className="space-y-2 max-h-56 overflow-y-auto">
                {overview.alerts.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-900">
                        Bus {a.busNumber}: {a.title}
                      </span>
                      <p className="text-slate-500 truncate">{a.description}</p>
                    </div>
                    {a.isActive ? (
                      <button
                        type="button"
                        onClick={() => handleResolveAlert(a.id)}
                        className="rounded bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 shrink-0 cursor-pointer"
                      >
                        Resolve
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400 shrink-0">Resolved</span>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0f4c81]" />
                <span>Application Users ({overview.users.length})</span>
              </h2>
              <div className="space-y-2">
                {overview.users.map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        {u.name}{' '}
                        <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] uppercase text-slate-600">
                          {u.role}
                        </span>
                      </p>
                      <p className="text-slate-500">{u.email}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleUserStatus(u)}
                      className={`rounded px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                        u.isActive
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {u.isActive ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Routes & Intermediate Stops Overview */}
        {overview?.routes && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <RouteIcon className="w-4 h-4 text-[#0f4c81]" />
              <span>Managed Routes &amp; Stops ({overview.routes.length})</span>
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Route #</th>
                    <th className="py-2 pr-3 font-semibold">Route Name</th>
                    <th className="py-2 pr-3 font-semibold">Corridor</th>
                    <th className="py-2 pr-3 font-semibold">Distance / Est. Time</th>
                    <th className="py-2 font-semibold">Stops</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {overview.routes.map((route) => (
                    <tr key={route.id}>
                      <td className="py-2.5 pr-3 font-bold text-slate-900">{route.routeNumber}</td>
                      <td className="py-2.5 pr-3 text-slate-700">{route.routeName}</td>
                      <td className="py-2.5 pr-3 text-slate-600">{route.corridorTag || 'Standard'}</td>
                      <td className="py-2.5 pr-3 text-slate-600">
                        {route.totalDistanceKm} km · {route.estimatedDurationMinutes} mins
                      </td>
                      <td className="py-2.5 text-slate-600">
                        {(route.stops || []).map((s) => s.stopName).join(' -> ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </MainLayout>
  );
};

export default AdminDashboard;
