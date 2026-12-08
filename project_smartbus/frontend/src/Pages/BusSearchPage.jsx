import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Clock, Armchair, Accessibility, Bus } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import BusSearchForm from '../Components/BusSearchForm';
import BusCard from '../Components/BusCard';
import CrowdBadge from '../Components/CrowdBadge';
import { useBusData } from '../Hooks/useBusData';
import { INITIAL_RECENT_SEARCHES } from '../Services/sampleBusData';
import { useLocalStorage } from '../Hooks/useLocalStorage';
import { getCapacityBreakdown } from '../Services/crowdUtils';

/**
 * Dedicated Phase 2 Bus Search & Multi-Bus Comparison Page.
 */
const BusSearchPage = () => {
  const { buses } = useBusData();
  const [busNumberQuery, setBusNumberQuery] = useState('');
  const [originQuery, setOriginQuery] = useState('Adyar Signal');
  const [destinationQuery, setDestinationQuery] = useState('T. Nagar');
  const [recentSearches, setRecentSearches] = useLocalStorage(
    'smartbus_recent_searches',
    INITIAL_RECENT_SEARCHES
  );

  const handleSwapLocations = () => {
    setOriginQuery(destinationQuery);
    setDestinationQuery(originQuery);
  };

  const handleSearchSubmit = () => {
    const label = busNumberQuery.trim()
      ? `Bus ${busNumberQuery.trim().toUpperCase()}`
      : `${originQuery.trim() || 'Any'} to ${destinationQuery.trim() || 'Any'}`;

    setRecentSearches((prev) => [
      {
        id: `recent-${Date.now()}`,
        label,
        origin: originQuery.trim(),
        destination: destinationQuery.trim(),
        busNumber: busNumberQuery.trim(),
      },
      ...prev.filter((item) => item.label.toLowerCase() !== label.toLowerCase()),
    ].slice(0, 5));
  };

  const handleSelectRecentSearch = (item) => {
    setBusNumberQuery(item.busNumber || '');
    setOriginQuery(item.origin || '');
    setDestinationQuery(item.destination || '');
  };

  const handleResetSearch = () => {
    setBusNumberQuery('');
    setOriginQuery('');
    setDestinationQuery('');
  };

  const matchingBuses = useMemo(() => {
    const bq = busNumberQuery.trim().toLowerCase();
    const oq = originQuery.trim().toLowerCase();
    const dq = destinationQuery.trim().toLowerCase();

    return buses
      .filter((bus) => {
        if (bq && !bus.busNumber.toLowerCase().includes(bq)) return false;
        if (oq) {
          const matchO =
            bus.origin.toLowerCase().includes(oq) ||
            (bus.intermediateStops || []).some((s) => s.toLowerCase().includes(oq));
          if (!matchO) return false;
        }
        if (dq) {
          const matchD =
            bus.destination.toLowerCase().includes(dq) ||
            bus.routeName.toLowerCase().includes(dq) ||
            (bus.intermediateStops || []).some((s) => s.toLowerCase().includes(dq));
          if (!matchD) return false;
        }
        return true;
      })
      .sort((a, b) => a.currentPassengers - b.currentPassengers);
  }, [buses, busNumberQuery, originQuery, destinationQuery]);

  return (
    <MainLayout>
      <div className="sb-container py-6 sm:py-8 space-y-6">
        <BusSearchForm
          busNumberQuery={busNumberQuery}
          originQuery={originQuery}
          destinationQuery={destinationQuery}
          recentSearches={recentSearches}
          onBusNumberChange={setBusNumberQuery}
          onOriginChange={setOriginQuery}
          onDestinationChange={setDestinationQuery}
          onSwapLocations={handleSwapLocations}
          onSearchSubmit={handleSearchSubmit}
          onSelectRecentSearch={handleSelectRecentSearch}
          onResetSearch={handleResetSearch}
        />

        {/* Side-by-Side Comparison Table for Matched Buses */}
        {matchingBuses.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-4 h-4 text-[#0f4c81]" aria-hidden="true" />
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  Corridor Comparison Matrix ({matchingBuses.length} matching buses)
                </h2>
              </div>
              <span className="text-xs text-slate-500">Ordered by lowest passenger load</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-600 text-xs">
                    <th className="py-3 px-4 font-semibold">Bus &amp; Route</th>
                    <th className="py-3 px-4 font-semibold">Sched. / Est. Arrival</th>
                    <th className="py-3 px-4 font-semibold">Occupancy</th>
                    <th className="py-3 px-4 font-semibold">Seats &amp; Accessible</th>
                    <th className="py-3 px-4 font-semibold">Crowd Level</th>
                    <th className="py-3 px-4 font-semibold text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {matchingBuses.map((bus) => {
                    const { availableSeats, availableTotal } = getCapacityBreakdown(bus);
                    return (
                      <tr key={bus.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">Bus {bus.busNumber}</div>
                          <div className="text-xs text-slate-500">{bus.routeName}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="inline-flex items-center gap-1 font-semibold text-slate-900">
                            <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                            <span>Est. {bus.estimatedArrival}</span>
                          </div>
                          <div className="text-xs text-slate-500">Sched. {bus.scheduledArrival}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900">
                            {bus.currentPassengers} / {bus.permittedCapacity}
                          </div>
                          <div className="text-xs text-slate-500">{availableTotal} space left</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="inline-flex items-center gap-1 text-slate-800 font-medium">
                            <Armchair className="w-3.5 h-3.5 text-[#0f4c81]" aria-hidden="true" />
                            <span>{availableSeats} seats</span>
                          </div>
                          <div className="inline-flex items-center gap-1 text-xs text-slate-500 ml-2">
                            <Accessibility className="w-3.5 h-3.5 text-[#0d9488]" aria-hidden="true" />
                            <span>{bus.accessibleSeatsAvailable} access.</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <CrowdBadge level={bus.crowdLevel} size="sm" />
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Link
                            to={`/bus/${bus.id}`}
                            className="font-semibold text-[#0f4c81] hover:underline"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Matching Bus Cards ({matchingBuses.length})
          </h2>
          {matchingBuses.length > 0 ? (
            <div className="space-y-4">
              {matchingBuses.map((bus) => (
                <BusCard key={bus.id} bus={bus} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
              <Bus className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-900">No buses match that query</p>
              <button
                type="button"
                onClick={handleResetSearch}
                className="text-xs font-semibold text-[#0f4c81] hover:underline cursor-pointer"
              >
                Clear filters to view all buses
              </button>
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  );
};

export default BusSearchPage;
