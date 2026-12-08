/**
 * Utility helpers for crowd metrics, seat availability, and capacity rules.
 * Ensures SmartBus never recommends boarding beyond legally permitted capacity.
 */

export const CROWD_LEVEL_META = {
  'Low Crowd': {
    label: 'Low Crowd',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    barClass: 'bg-emerald-600',
    summary: 'Comfortable seating available',
  },
  'Moderate Crowd': {
    label: 'Moderate Crowd',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    barClass: 'bg-amber-500',
    summary: 'Limited seats, standing space open',
  },
  'High Crowd': {
    label: 'High Crowd',
    badgeClass: 'bg-red-50 text-red-700 border-red-200',
    barClass: 'bg-red-600',
    summary: 'Standing room only, near capacity',
  },
};

export const getCapacityBreakdown = (bus) => {
  const availableSeats = Math.max(0, bus.seatingCapacity - bus.sittingPassengers);
  const availableTotal = Math.max(0, bus.permittedCapacity - bus.currentPassengers);
  const occupancyPercent = Math.min(
    100,
    Math.round((bus.currentPassengers / bus.permittedCapacity) * 100)
  );
  const projectedNextStopCount = Math.max(
    0,
    bus.currentPassengers + bus.projectedBoardingNextStops - bus.projectedAlightingNextStops
  );
  const canBoardSafely = availableTotal > 0;

  return {
    availableSeats,
    availableTotal,
    occupancyPercent,
    projectedNextStopCount,
    canBoardSafely,
  };
};
