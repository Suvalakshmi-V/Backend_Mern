import { Search, MapPin, Bus, ArrowLeftRight, Clock, RotateCcw } from 'lucide-react';

/**
 * Passenger search form supporting bus number lookup, origin-destination search,
 * and clickable recent searches.
 */
const BusSearchForm = ({
  busNumberQuery,
  originQuery,
  destinationQuery,
  recentSearches,
  onBusNumberChange,
  onOriginChange,
  onDestinationChange,
  onSwapLocations,
  onSearchSubmit,
  onSelectRecentSearch,
  onResetSearch,
}) => {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      id="search-section"
      aria-label="Bus Search"
      className="bg-white border border-slate-200 rounded-2xl shadow-xs p-5 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Find Less Crowded Buses for Your Route
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Compare passenger load, seat availability, and arrival estimates across buses heading to the same destination.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetSearch}
          className="self-start inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Show All Buses</span>
        </button>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
          {/* Starting Location */}
          <div className="lg:col-span-4">
            <label
              htmlFor="origin-input"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
            >
              Starting Stop
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="origin-input"
                type="text"
                value={originQuery}
                onChange={(e) => onOriginChange(e.target.value)}
                placeholder="e.g. Adyar Signal, Guindy"
                className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="lg:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={onSwapLocations}
              title="Swap starting stop and destination"
              aria-label="Swap starting stop and destination"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Destination */}
          <div className="lg:col-span-4">
            <label
              htmlFor="destination-input"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
            >
              Destination
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-[#0d9488] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="destination-input"
                type="text"
                value={destinationQuery}
                onChange={(e) => onDestinationChange(e.target.value)}
                placeholder="e.g. T. Nagar, Broadway"
                className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
              />
            </div>
          </div>

          {/* Bus Number */}
          <div className="lg:col-span-3">
            <label
              htmlFor="bus-number-input"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
            >
              Bus Number (Optional)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Bus
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="bus-number-input"
                  type="text"
                  value={busNumberQuery}
                  onChange={(e) => onBusNumberChange(e.target.value)}
                  placeholder="e.g. 29C, 47A"
                  className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0f4c81] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0c3d68] transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Recent Searches */}
      {recentSearches && recentSearches.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Recent Searches:</span>
          </span>
          {recentSearches.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectRecentSearch(item)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-[#0f4c81]/40 hover:bg-[#eff6ff] hover:text-[#0f4c81] transition-colors cursor-pointer"
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default BusSearchForm;
