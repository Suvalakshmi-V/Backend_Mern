import { useState, useMemo, useCallback } from 'react';
import { SlidersHorizontal, Bus, Clock, Users } from 'lucide-react';
import MainLayout from '../Layouts/MainLayout';
import BusSearchForm from '../Components/BusSearchForm';
import AlertsBanner from '../Components/AlertsBanner';
import SmartComparisonPanel from '../Components/SmartComparisonPanel';
import BusCard from '../Components/BusCard';
import NearbyStopsSection from '../Components/NearbyStopsSection';
import { INITIAL_RECENT_SEARCHES } from '../Services/sampleBusData';
import { useLocalStorage } from '../Hooks/useLocalStorage';
import { getCapacityBreakdown } from '../Services/crowdUtils';
import { useBusData } from '../Hooks/useBusData';

const CROWD_FILTER_OPTIONS = ['All', 'Low Crowd', 'Moderate Crowd', 'High Crowd'];

/**
 * Passenger Home Page connected to BusContext (live Socket.IO + API with sample fallback).
 */
const PassengerHome = () => {
  const { buses, stops, alerts, dismissAlertLocally } = useBusData();

  const [busNumberQuery, setBusNumberQuery] = useState('');
  const [originQuery, setOriginQuery] = useState('');
  const [destinationQuery, setDestinationQuery] = useState('');
  const [selectedStopName, setSelectedStopName] = useState('');
  const [crowdFilter, setCrowdFilter] = useState('All');
  const [sortBy, setSortBy] = useState('arrival');
  const [recentSearches, setRecentSearches] = useLocalStorage(
    'smartbus_recent_searches',
    INITIAL_RECENT_SEARCHES
  );

  const handleScrollToSection = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSwapLocations = () => {
    setOriginQuery(destinationQuery);
    setDestinationQuery(originQuery);
  };

  const handleSearchSubmit = () => {
    const trimmedBus = busNumberQuery.trim();
    const trimmedOrigin = originQuery.trim();
    const trimmedDest = destinationQuery.trim();

    if (!trimmedBus && !trimmedOrigin && !trimmedDest) {
      return;
    }

    const label = trimmedBus
      ? `Bus ${trimmedBus.toUpperCase()}`
      : `${trimmedOrigin || 'Any Stop'} to ${trimmedDest || 'Any Destination'}`;

    const newEntry = {
      id: `recent-${Date.now()}`,
      label,
      origin: trimmedOrigin,
      destination: trimmedDest,
      busNumber: trimmedBus,
    };

    setRecentSearches((prev) => {
      const withoutDuplicate = prev.filter(
        (item) => item.label.toLowerCase() !== label.toLowerCase()
      );
      return [newEntry, ...withoutDuplicate].slice(0, 5);
    });
  };

  const handleSelectRecentSearch = (item) => {
    setBusNumberQuery(item.busNumber || '');
    setOriginQuery(item.origin || '');
    setDestinationQuery(item.destination || '');
    setSelectedStopName('');
  };

  const handleResetSearch = () => {
    setBusNumberQuery('');
    setOriginQuery('');
    setDestinationQuery('');
    setSelectedStopName('');
    setCrowdFilter('All');
    setSortBy('arrival');
  };

  const handleInspectBusFromComparison = (busNum) => {
    setBusNumberQuery(busNum);
    setOriginQuery('');
    setDestinationQuery('');
    setSelectedStopName('');
    setCrowdFilter('All');
    handleScrollToSection('upcoming-buses-section');
  };

  const tNagarComparisonBuses = useMemo(
    () => buses.filter((bus) => bus.destination === 'T. Nagar'),
    [buses]
  );

  const filteredBuses = useMemo(() => {
    const busQuery = busNumberQuery.trim().toLowerCase();
    const origQuery = originQuery.trim().toLowerCase();
    const destQuery = destinationQuery.trim().toLowerCase();
    const stopFilter = selectedStopName.trim().toLowerCase();

    const matches = buses.filter((bus) => {
      if (busQuery && !bus.busNumber.toLowerCase().includes(busQuery)) {
        return false;
      }

      if (origQuery) {
        const matchesOrigin =
          bus.origin.toLowerCase().includes(origQuery) ||
          (bus.intermediateStops || []).some((stop) => stop.toLowerCase().includes(origQuery));
        if (!matchesOrigin) return false;
      }

      if (destQuery) {
        const matchesDestination =
          bus.destination.toLowerCase().includes(destQuery) ||
          bus.routeName.toLowerCase().includes(destQuery) ||
          (bus.intermediateStops || []).some((stop) => stop.toLowerCase().includes(destQuery));
        if (!matchesDestination) return false;
      }

      if (stopFilter) {
        const servesStop =
          bus.origin.toLowerCase() === stopFilter ||
          (bus.intermediateStops || []).some((stop) => stop.toLowerCase() === stopFilter);
        if (!servesStop) return false;
      }

      if (crowdFilter !== 'All' && bus.crowdLevel !== crowdFilter) {
        return false;
      }

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'least-crowded') {
        return a.currentPassengers - b.currentPassengers;
      }
      if (sortBy === 'most-seats') {
        return (
          getCapacityBreakdown(b).availableSeats - getCapacityBreakdown(a).availableSeats
        );
      }
      return (a.estimatedArrival || '').localeCompare(b.estimatedArrival || '');
    });
  }, [buses, busNumberQuery, originQuery, destinationQuery, selectedStopName, crowdFilter, sortBy]);

  const lowCrowdCount = useMemo(
    () => buses.filter((bus) => bus.crowdLevel === 'Low Crowd').length,
    [buses]
  );

  return (
    <MainLayout>
      <div className="sb-container py-6 sm:py-8 space-y-8">
        <section aria-label="Service Overview" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center gap-3">
            <div className="rounded-lg bg-[#eff6ff] p-2.5 text-[#0f4c81]">
              <Bus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Active Fleet Routes</p>
              <p className="text-lg font-bold text-slate-900">{buses.length} Buses</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-700">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Low Crowd Options</p>
              <p className="text-lg font-bold text-slate-900">{lowCrowdCount} Buses Free</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center gap-3">
            <div className="rounded-lg bg-slate-100 p-2.5 text-slate-700">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Peak Corridor Window</p>
              <p className="text-lg font-bold text-slate-900">09:00 AM T. Nagar</p>
            </div>
          </div>
        </section>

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

        <AlertsBanner alerts={alerts} onDismissAlert={dismissAlertLocally} />

        <SmartComparisonPanel
          corridorTitle="T. Nagar Bound (Around 9:00 AM)"
          buses={tNagarComparisonBuses}
          onSelectBus={handleInspectBusFromComparison}
        />

        <NearbyStopsSection
          stops={stops.slice(0, 4)}
          selectedStopName={selectedStopName}
          onSelectStop={setSelectedStopName}
        />

        <section
          id="upcoming-buses-section"
          aria-label="Upcoming and Available Buses"
          className="space-y-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Upcoming &amp; Available Buses ({filteredBuses.length})
              </h2>
              <p className="text-xs text-slate-500">
                Estimated arrival times account for traffic conditions and are not guaranteed exact times.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
                {CROWD_FILTER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCrowdFilter(option)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      crowdFilter === option
                        ? 'bg-[#0f4c81] text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                <label htmlFor="sort-buses-select" className="sr-only">
                  Sort buses
                </label>
                <select
                  id="sort-buses-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs font-medium text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="arrival">Sort: Earliest Est. Arrival</option>
                  <option value="least-crowded">Sort: Least Crowded</option>
                  <option value="most-seats">Sort: Most Seats Free</option>
                </select>
              </div>
            </div>
          </div>

          {filteredBuses.length > 0 ? (
            <div className="space-y-4">
              {filteredBuses.map((bus) => (
                <BusCard key={bus.id} bus={bus} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-3">
              <Bus className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-slate-900">
                  No matching buses found
                </h3>
                <p className="text-xs text-slate-500">
                  Try clearing your stop, crowd level, or route search filters.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetSearch}
                className="inline-flex items-center justify-center rounded-lg bg-[#0f4c81] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0c3d68] cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  );
};

export default PassengerHome;
