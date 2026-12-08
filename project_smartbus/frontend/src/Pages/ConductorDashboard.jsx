import { useState, useEffect, useMemo } from 'react';
import {
  Ticket,
  Users,
  Armchair,
  UserPlus,
  UserMinus,
  Cpu,
  AlertTriangle,
  CheckCircle2,
  Bus,
} from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import CrowdBadge from '../Components/CrowdBadge';
import { apiRequest } from '../Services/apiClient';
import { useBusData } from '../Hooks/useBusData';
import { getCapacityBreakdown } from '../Services/crowdUtils';

/**
 * Phase 3 Conductor Dashboard:
 * Manages ticket issuance (storing gender and ticket category separately, including
 * Tamil Nadu women's free travel), boarding/alighting updates, and APC sensor readiness.
 */
const ConductorDashboard = () => {
  const { buses, upsertBusLocally } = useBusData();
  const [fetchedBus, setFetchedBus] = useState(null);
  const [recentTickets, setRecentTickets] = useState([]);
  const [ticketStats, setTicketStats] = useState({
    male: 0,
    female: 0,
    other: 0,
    paid: 0,
    women_free: 0,
    concession: 0,
    totalIssuedPassengers: 0,
  });
  const [gender, setGender] = useState('female');
  const [ticketCategory, setTicketCategory] = useState('women_free');
  const [boardingStop, setBoardingStop] = useState('');
  const [destinationStop, setDestinationStop] = useState('');
  const [passengerCount, setPassengerCount] = useState(1);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest('/conductor/assigned-bus')
      .then((res) => {
        if (!active) return;
        setFetchedBus(res.bus);
        setRecentTickets(res.recentTickets || []);
        if (res.ticketStats) setTicketStats(res.ticketStats);
        const stops = res.bus?.intermediateStops || [];
        if (stops.length >= 2) {
          setBoardingStop((prev) => prev || stops[0]);
          setDestinationStop((prev) => prev || stops[stops.length - 1]);
        }
      })
      .catch((err) => {
        if (!active) return;
        setErrorMsg(err.message);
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

  const handleIssueTicket = async (e) => {
    e.preventDefault();
    if (!assignedBus) return;
    setSubmitting(true);
    setFeedback('');
    setErrorMsg('');

    try {
      const res = await apiRequest('/conductor/tickets', {
        method: 'POST',
        body: JSON.stringify({
          busId: assignedBus.id,
          gender,
          ticketCategory,
          boardingStop,
          destinationStop,
          passengerCount: Number(passengerCount),
        }),
      });
      setAssignedBus(res.bus);
      upsertBusLocally(res.bus);
      setRecentTickets((prev) => [res.ticket, ...prev].slice(0, 15));
      if (res.ticketStats) setTicketStats(res.ticketStats);
      setFeedback(
        res.movement?.capacityExceeded
          ? 'Permitted capacity limit reached. Additional boarding prevented.'
          : `Ticket recorded (${gender}, ${ticketCategory.replace('_', ' ')}).`
      );
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleMovement = async (entering, exiting) => {
    if (!assignedBus) return;
    setFeedback('');
    setErrorMsg('');
    try {
      const res = await apiRequest('/conductor/passenger-movement', {
        method: 'POST',
        body: JSON.stringify({
          busId: assignedBus.id,
          entering,
          exiting,
          stopName: boardingStop || assignedBus.currentLocation,
        }),
      });
      setAssignedBus(res.bus);
      upsertBusLocally(res.bus);
      if (res.movement?.capacityExceeded) {
        setFeedback('Maximum permitted capacity reached. Do not allow excess boarding.');
      } else {
        setFeedback(`Updated passenger count: ${res.bus.currentPassengers}/${res.bus.permittedCapacity}.`);
      }
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleTestSensorMismatch = async () => {
    if (!assignedBus) return;
    setFeedback('');
    setErrorMsg('');
    try {
      const res = await apiRequest('/integrations/sensors/door-event', {
        method: 'POST',
        body: JSON.stringify({
          busId: assignedBus.id,
          entering: 2,
          exiting: 0,
          stopName: boardingStop || assignedBus.currentLocation,
        }),
      });
      setAssignedBus(res.bus);
      upsertBusLocally(res.bus);
      setFeedback(
        res.snapshot.discrepancyFlag
          ? 'Sample APC sensor reported +2 entry; discrepancy flagged for verification.'
          : 'Sensor count matches conductor count.'
      );
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const stops = assignedBus?.intermediateStops || [];
  const breakdown = assignedBus ? getCapacityBreakdown(assignedBus) : null;

  return (
    <MainLayout>
      <div className="sb-container py-6 sm:py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Conductor Dashboard</h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Record passenger tickets, entry/exit counts, and monitor capacity on your assigned bus.
            </p>
          </div>
          {assignedBus && <CrowdBadge level={assignedBus.crowdLevel} />}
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

        {assignedBus && breakdown && (
          <>
            {/* Assigned Bus Overview */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Bus className="w-3.5 h-3.5 text-[#0f4c81]" />
                  <span>Assigned Bus &amp; Route</span>
                </span>
                <p className="text-lg font-bold text-slate-900 mt-1">Bus {assignedBus.busNumber}</p>
                <p className="text-xs text-slate-600 truncate">{assignedBus.routeName}</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#0f4c81]" />
                  <span>Current Passenger Count</span>
                </span>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {assignedBus.currentPassengers} / {assignedBus.permittedCapacity}
                </p>
                <p className="text-xs text-slate-600">
                  {breakdown.availableTotal} total spaces left
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Armchair className="w-3.5 h-3.5 text-[#0f4c81]" />
                  <span>Sitting &amp; Standing</span>
                </span>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {assignedBus.sittingPassengers} sit · {assignedBus.standingPassengers} stand
                </p>
                <p className="text-xs text-slate-600">{breakdown.availableSeats} seats free</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-[#0d9488]" />
                  <span>APC Door Sensor Comparison</span>
                </span>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  Sensor: {assignedBus.sensorPassengerCount ?? assignedBus.currentPassengers}
                </p>
                <p className="text-xs text-slate-600">
                  {assignedBus.sensorDiscrepancyFlag
                    ? 'Mismatch flagged for review'
                    : 'Matches conductor tally'}
                </p>
              </div>
            </section>

            {/* Gender & Ticket Category Breakdown (Stored Separately) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <h2 className="text-sm font-bold text-slate-900">
                  Gender &amp; Ticket Category Tally (Stored Separately)
                </h2>
                <span className="text-xs text-slate-500">
                  Total Ticketed: {ticketStats.totalIssuedPassengers} passengers
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2">
                  <span className="text-slate-500 block">Male</span>
                  <span className="text-base font-bold text-slate-900">{ticketStats.male}</span>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2">
                  <span className="text-slate-500 block">Female</span>
                  <span className="text-base font-bold text-slate-900">{ticketStats.female}</span>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2">
                  <span className="text-slate-500 block">Other</span>
                  <span className="text-base font-bold text-slate-900">{ticketStats.other}</span>
                </div>
                <div className="rounded-lg bg-teal-50/70 border border-teal-200 px-3 py-2">
                  <span className="text-teal-800 block font-medium">TN Women Free</span>
                  <span className="text-base font-bold text-teal-900">{ticketStats.women_free}</span>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2">
                  <span className="text-slate-500 block">Paid Tickets</span>
                  <span className="text-base font-bold text-slate-900">{ticketStats.paid}</span>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2">
                  <span className="text-slate-500 block">Concession</span>
                  <span className="text-base font-bold text-slate-900">{ticketStats.concession}</span>
                </div>
              </div>
            </section>

            {/* Ticket Entry + Quick Entry/Exit */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-[#0f4c81]" aria-hidden="true" />
                  <span>Issue Passenger Ticket</span>
                </h2>

                <form onSubmit={handleIssueTicket} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Passenger Gender (Stored Separately)
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Ticket Category
                      </label>
                      <select
                        value={ticketCategory}
                        onChange={(e) => setTicketCategory(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        <option value="women_free">TN Women&apos;s Free Travel (Zero Fare)</option>
                        <option value="paid">Paid Standard Ticket</option>
                        <option value="concession">Student / Senior Concession</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Boarding Stop
                      </label>
                      <select
                        value={boardingStop}
                        onChange={(e) => setBoardingStop(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        {stops.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Destination Stop
                      </label>
                      <select
                        value={destinationStop}
                        onChange={(e) => setDestinationStop(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        {stops.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Passengers
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={passengerCount}
                        onChange={(e) => setPassengerCount(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f4c81] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0c3d68] disabled:opacity-60 cursor-pointer"
                  >
                    <Ticket className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? 'Recording...' : 'Record Ticket & Update Load'}</span>
                  </button>
                </form>
              </section>

              <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <h2 className="text-base font-bold text-slate-900">
                  Quick Entry / Exit &amp; Sensor Check
                </h2>
                <p className="text-xs text-slate-600">
                  Adjust counts immediately when passengers board or alight at a stop.
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleMovement(1, 0)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>+1 Boarding</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMovement(0, 1)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <UserMinus className="w-4 h-4" />
                    <span>-1 Exiting</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMovement(3, 0)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>+3 Boarding</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMovement(0, 3)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <UserMinus className="w-4 h-4" />
                    <span>-3 Exiting</span>
                  </button>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">
                      Future Door Sensor Integration
                    </span>
                    <span className="text-slate-500">Hardware Ready</span>
                  </div>
                  {assignedBus.sensorDiscrepancyFlag && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-800 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Discrepancy detected: Sensor ({assignedBus.sensorPassengerCount}) vs Conductor ({assignedBus.currentPassengers}). Flagged for Admin verification.
                      </span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={handleTestSensorMismatch}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Cpu className="w-3.5 h-3.5 text-[#0d9488]" />
                    <span>Simulate Door Sensor (+2 Entry Event)</span>
                  </button>
                </div>
              </section>
            </div>

            {/* Recent Tickets Log */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900">
                Recent Tickets Issued ({recentTickets.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-3 font-semibold">Gender</th>
                      <th className="py-2 pr-3 font-semibold">Ticket Category</th>
                      <th className="py-2 pr-3 font-semibold">Segment</th>
                      <th className="py-2 pr-3 font-semibold">Passengers</th>
                      <th className="py-2 font-semibold">Fare</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentTickets.map((t) => (
                      <tr key={t.id}>
                        <td className="py-2 pr-3 capitalize font-medium text-slate-800">{t.gender}</td>
                        <td className="py-2 pr-3">
                          <span
                            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                              t.ticketCategory === 'women_free'
                                ? 'bg-teal-50 text-teal-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {t.ticketCategory === 'women_free'
                              ? "TN Women's Free"
                              : t.ticketCategory === 'concession'
                              ? 'Concession'
                              : 'Paid'}
                          </span>
                        </td>
                        <td className="py-2 pr-3 text-slate-600">
                          {t.boardingStop} &rarr; {t.destinationStop}
                        </td>
                        <td className="py-2 pr-3 font-medium">{t.passengerCount}</td>
                        <td className="py-2 font-semibold text-slate-900">Rs. {t.fareAmount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default ConductorDashboard;
