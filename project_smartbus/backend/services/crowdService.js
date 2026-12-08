/**
 * SmartBus Crowd Calculation & Passenger Distribution Engine (Phase 7).
 * Enforces permitted passenger capacity, calculates crowd categories,
 * estimates stop-wise occupancy, and evaluates multi-bus suitability.
 */

export const classifyCrowdLevel = (currentPassengers, seatingCapacity, permittedCapacity) => {
  if (permittedCapacity <= 0) return 'High Crowd';
  const ratio = currentPassengers / permittedCapacity;

  if (currentPassengers <= seatingCapacity * 0.72 && ratio < 0.55) {
    return 'Low Crowd';
  }
  if (currentPassengers <= seatingCapacity || ratio < 0.85) {
    return 'Moderate Crowd';
  }
  return 'High Crowd';
};

export const splitSittingAndStanding = (totalPassengers, seatingCapacity, permittedCapacity) => {
  const clampedTotal = Math.max(0, Math.min(totalPassengers, permittedCapacity));
  const sittingPassengers = Math.min(clampedTotal, seatingCapacity);
  const standingPassengers = Math.max(0, clampedTotal - sittingPassengers);

  return {
    currentPassengers: clampedTotal,
    sittingPassengers,
    standingPassengers,
  };
};

export const enrichBusCrowdMetrics = (bus) => {
  const seatingCapacity = Number(bus.seatingCapacity || 40);
  const standingCapacity = Number(bus.standingCapacity || 20);
  const permittedCapacity = Number(bus.permittedCapacity || seatingCapacity + standingCapacity);

  const { currentPassengers, sittingPassengers, standingPassengers } =
    splitSittingAndStanding(bus.currentPassengers ?? 0, seatingCapacity, permittedCapacity);

  const availableSeats = Math.max(0, seatingCapacity - sittingPassengers);
  const availableStanding = Math.max(0, standingCapacity - standingPassengers);
  const availableTotal = Math.max(0, permittedCapacity - currentPassengers);
  const occupancyPercent = permittedCapacity > 0
    ? Math.min(100, Math.round((currentPassengers / permittedCapacity) * 100))
    : 100;

  const crowdLevel = classifyCrowdLevel(currentPassengers, seatingCapacity, permittedCapacity);

  const boardingNext = Number(bus.projectedBoardingNextStops ?? 4);
  const alightingNext = Number(bus.projectedAlightingNextStops ?? 2);
  const projectedNextStopCount = Math.max(
    0,
    Math.min(permittedCapacity, currentPassengers + boardingNext - alightingNext)
  );
  const projectedNextStopAvailable = Math.max(0, permittedCapacity - projectedNextStopCount);

  const canBoardSafely =
    availableTotal > 0 &&
    bus.serviceStatus !== 'Breakdown' &&
    bus.serviceStatus !== 'Cancelled';

  const accessibleSeatsTotal = Number(bus.accessibleSeatsTotal ?? 4);
  const accessibleSeatsAvailable = Math.min(
    accessibleSeatsTotal,
    Math.max(0, Number(bus.accessibleSeatsAvailable ?? Math.min(accessibleSeatsTotal, availableSeats)))
  );

  const sensorCount = Number(bus.sensorPassengerCount ?? currentPassengers);
  const sensorDiscrepancyDifference = sensorCount - currentPassengers;
  const sensorDiscrepancyFlag =
    Boolean(bus.sensorDiscrepancyFlag) || Math.abs(sensorDiscrepancyDifference) > 0;

  return {
    ...bus,
    seatingCapacity,
    standingCapacity,
    permittedCapacity,
    currentPassengers,
    sittingPassengers,
    standingPassengers,
    availableSeats,
    availableStanding,
    availableTotal,
    occupancyPercent,
    crowdLevel,
    projectedNextStopCount,
    projectedNextStopAvailable,
    canBoardSafely,
    accessibleSeatsTotal,
    accessibleSeatsAvailable,
    sensorDiscrepancyDifference,
    sensorDiscrepancyFlag,
  };
};

/**
 * Compares buses heading to the same destination and adds non-binding
 * comfort and safety guidance for passengers.
 */
export const compareCorridorBuses = (buses) => {
  const enriched = buses.map(enrichBusCrowdMetrics);

  return enriched
    .map((bus) => {
      let recommendationReason = '';
      let isRecommended = false;

      if (!bus.canBoardSafely) {
        recommendationReason =
          bus.serviceStatus === 'Breakdown' || bus.serviceStatus === 'Cancelled'
            ? `Service unavailable (${bus.serviceStatus}). Please select an active alternative bus.`
            : 'At maximum legally permitted capacity. Do not board; consider an alternative bus.';
      } else if (bus.crowdLevel === 'Low Crowd' && bus.availableSeats >= 10) {
        isRecommended = true;
        recommendationReason = `${bus.availableSeats} seats available including ${bus.accessibleSeatsAvailable} accessible seats. Recommended for seated comfort.`;
      } else if (bus.crowdLevel === 'Moderate Crowd') {
        recommendationReason = `${bus.availableSeats} seats remaining and ${bus.availableStanding} standing spaces open.`;
      } else {
        recommendationReason =
          'High occupancy with standing room only. Later buses on this corridor may offer seated comfort.';
      }

      return {
        ...bus,
        isRecommended,
        distributionNote: bus.distributionNote || recommendationReason,
      };
    })
    .sort((a, b) => a.currentPassengers - b.currentPassengers);
};

export const calculatePassengerMovement = (bus, entering = 0, exiting = 0) => {
  const safeEntering = Math.max(0, Number(entering) || 0);
  const safeExiting = Math.max(0, Number(exiting) || 0);
  const rawNext = (bus.currentPassengers || 0) + safeEntering - safeExiting;
  const permittedCapacity = Number(bus.permittedCapacity || 60);
  const clampedNext = Math.max(0, Math.min(permittedCapacity, rawNext));
  const capacityExceeded = rawNext > permittedCapacity;

  const updated = splitSittingAndStanding(
    clampedNext,
    Number(bus.seatingCapacity || 40),
    permittedCapacity
  );

  const nextAccessibleAvailable = Math.min(
    Number(bus.accessibleSeatsTotal ?? 4),
    Math.max(0, Number(bus.seatingCapacity || 40) - updated.sittingPassengers)
  );

  return {
    ...updated,
    accessibleSeatsAvailable: nextAccessibleAvailable,
    capacityExceeded,
    rejectedBoardingCount: capacityExceeded ? rawNext - permittedCapacity : 0,
  };
};
