import { isDatabaseConnected } from '../config/db.js';
import { createSeedData } from '../config/seedData.js';
import {
  enrichBusCrowdMetrics,
  calculatePassengerMovement,
  compareCorridorBuses,
} from './crowdService.js';
import User from '../models/User.js';
import Bus from '../models/Bus.js';
import Route from '../models/Route.js';
import BusStop from '../models/BusStop.js';
import Schedule from '../models/Schedule.js';
import Trip from '../models/Trip.js';
import Ticket from '../models/Ticket.js';
import PassengerCount from '../models/PassengerCount.js';
import BusAlert from '../models/BusAlert.js';
import Notification from '../models/Notification.js';

let memoryState = null;

/**
 * Initializes the in-memory sample store when MongoDB is not connected.
 */
export const initStore = async () => {
  if (!memoryState) {
    memoryState = await createSeedData();
  }
};

const getMemory = async () => {
  if (!memoryState) {
    await initStore();
  }
  return memoryState;
};

const formatMongoBus = (busDoc, routeDoc = null, scheduleDoc = null, tripDoc = null) => {
  const obj = busDoc.toObject ? busDoc.toObject() : busDoc;
  const stops = routeDoc?.stops?.map((s) => s.stopName) || [];
  return enrichBusCrowdMetrics({
    id: String(obj._id),
    busNumber: obj.busNumber,
    fleetCode: obj.fleetCode,
    serviceType: obj.serviceType,
    routeId: obj.route ? String(obj.route) : null,
    routeName: obj.routeName,
    origin: obj.origin,
    destination: obj.destination,
    selectedStop: obj.origin,
    corridorWindow: scheduleDoc?.corridorWindow || '09:00 AM',
    scheduledDeparture: scheduleDoc?.scheduledDeparture || '09:00 AM',
    scheduledArrival: scheduleDoc?.scheduledArrival || '09:00 AM',
    estimatedArrival: scheduleDoc?.estimatedArrival || '09:04 AM',
    estimatedTravelMinutes: routeDoc?.estimatedDurationMinutes || 26,
    seatingCapacity: obj.seatingCapacity,
    standingCapacity: obj.standingCapacity,
    permittedCapacity: obj.permittedCapacity,
    sittingPassengers: obj.sittingPassengers,
    standingPassengers: obj.standingPassengers,
    currentPassengers: obj.currentPassengers,
    sensorPassengerCount: obj.sensorPassengerCount,
    sensorDiscrepancyFlag: obj.sensorDiscrepancyFlag,
    sensorStatus: obj.sensorStatus,
    gpsStatus: obj.gpsStatus,
    accessibleSeatsTotal: obj.accessibleSeatsTotal,
    accessibleSeatsAvailable: obj.accessibleSeatsAvailable,
    currentLocation: obj.currentLocation?.stopName || obj.origin,
    distanceFromStopKm: obj.currentLocation?.distanceFromStopKm ?? 1.0,
    routeProgressPercent: obj.currentLocation?.routeProgressPercent ?? 20,
    latitude: obj.currentLocation?.latitude ?? 13.0067,
    longitude: obj.currentLocation?.longitude ?? 80.2565,
    isSimulated: obj.currentLocation?.isSimulated ?? true,
    trafficStatus: obj.trafficStatus,
    trafficDelayMinutes: obj.trafficDelayMinutes,
    serviceStatus: obj.serviceStatus,
    tripStatus: tripDoc?.tripStatus || 'in_progress',
    intermediateStops: stops.length > 0 ? stops : [obj.origin, obj.destination],
  });
};

export const listBuses = async (filters = {}) => {
  let buses;
  if (isDatabaseConnected()) {
    const [busDocs, routeDocs, scheduleDocs, tripDocs] = await Promise.all([
      Bus.find().lean(),
      Route.find().lean(),
      Schedule.find().lean(),
      Trip.find().lean(),
    ]);
    const routeMap = new Map(routeDocs.map((r) => [String(r._id), r]));
    const scheduleMap = new Map(scheduleDocs.map((s) => [String(s.bus), s]));
    const tripMap = new Map(tripDocs.map((t) => [String(t.bus), t]));
    buses = busDocs.map((b) =>
      formatMongoBus(
        b,
        routeMap.get(String(b.route)),
        scheduleMap.get(String(b._id)),
        tripMap.get(String(b._id))
      )
    );
  } else {
    const mem = await getMemory();
    buses = mem.buses.map(enrichBusCrowdMetrics);
  }

  return buses.filter((bus) => {
    if (filters.busNumber && !bus.busNumber.toLowerCase().includes(filters.busNumber.toLowerCase())) {
      return false;
    }
    if (filters.origin) {
      const q = filters.origin.toLowerCase();
      const matchOrigin =
        bus.origin.toLowerCase().includes(q) ||
        bus.intermediateStops.some((s) => s.toLowerCase().includes(q));
      if (!matchOrigin) return false;
    }
    if (filters.destination) {
      const q = filters.destination.toLowerCase();
      const matchDest =
        bus.destination.toLowerCase().includes(q) ||
        bus.routeName.toLowerCase().includes(q) ||
        bus.intermediateStops.some((s) => s.toLowerCase().includes(q));
      if (!matchDest) return false;
    }
    if (filters.stop) {
      const q = filters.stop.toLowerCase();
      const matchStop =
        bus.origin.toLowerCase() === q ||
        bus.intermediateStops.some((s) => s.toLowerCase() === q);
      if (!matchStop) return false;
    }
    if (filters.crowdLevel && filters.crowdLevel !== 'All' && bus.crowdLevel !== filters.crowdLevel) {
      return false;
    }
    return true;
  });
};

export const getBusById = async (id) => {
  const buses = await listBuses();
  return buses.find((b) => b.id === id || b.busNumber.toLowerCase() === id.toLowerCase()) || null;
};

export const getCorridorComparison = async (destination = 'T. Nagar') => {
  const buses = await listBuses({ destination });
  return compareCorridorBuses(buses);
};

export const listStops = async () => {
  if (isDatabaseConnected()) {
    const docs = await BusStop.find().lean();
    return docs.map((s) => ({
      id: String(s._id),
      name: s.name,
      code: s.code,
      area: s.area,
      latitude: s.latitude,
      longitude: s.longitude,
      routesServed: s.routesServed || [],
      distanceMeters: 500,
      walkingMinutes: 6,
      nextDeparture: '08:55 AM',
    }));
  }
  const mem = await getMemory();
  return mem.stops;
};

export const listRoutes = async () => {
  if (isDatabaseConnected()) {
    const docs = await Route.find().lean();
    return docs.map((r) => ({ ...r, id: String(r._id) }));
  }
  const mem = await getMemory();
  return mem.routes;
};

export const listAlerts = async (includeInactive = false) => {
  if (isDatabaseConnected()) {
    const query = includeInactive ? {} : { isActive: true };
    const docs = await BusAlert.find(query).sort({ createdAt: -1 }).lean();
    return docs.map((a) => ({
      ...a,
      id: String(a._id),
      updatedAt: 'Live DB',
    }));
  }
  const mem = await getMemory();
  return includeInactive ? mem.alerts : mem.alerts.filter((a) => a.isActive);
};

export const findUserByEmail = async (email) => {
  const normalized = email.trim().toLowerCase();
  if (isDatabaseConnected()) {
    const doc = await User.findOne({ email: normalized }).lean();
    if (!doc) return null;
    return {
      ...doc,
      id: String(doc._id),
      assignedBusId: doc.assignedBus ? String(doc.assignedBus) : null,
    };
  }
  const mem = await getMemory();
  return mem.users.find((u) => u.email.toLowerCase() === normalized) || null;
};

export const findUserById = async (id) => {
  if (isDatabaseConnected()) {
    const doc = await User.findById(id).lean();
    if (!doc) return null;
    return {
      ...doc,
      id: String(doc._id),
      assignedBusId: doc.assignedBus ? String(doc.assignedBus) : null,
    };
  }
  const mem = await getMemory();
  return mem.users.find((u) => u.id === id) || null;
};

export const createUser = async ({ name, email, passwordHash, role = 'passenger', assignedBusId = null }) => {
  const normalized = email.trim().toLowerCase();
  if (isDatabaseConnected()) {
    const doc = await User.create({
      name,
      email: normalized,
      passwordHash,
      role,
      assignedBus: assignedBusId || null,
      isActive: true,
    });
    return {
      id: String(doc._id),
      name: doc.name,
      email: doc.email,
      role: doc.role,
      assignedBusId: doc.assignedBus ? String(doc.assignedBus) : null,
      isActive: doc.isActive,
    };
  }
  const mem = await getMemory();
  const newUser = {
    id: `user-${Date.now()}`,
    name,
    email: normalized,
    passwordHash,
    role,
    employeeId: null,
    assignedBusId,
    isActive: true,
  };
  mem.users.push(newUser);
  return newUser;
};

export const listUsers = async () => {
  if (isDatabaseConnected()) {
    const docs = await User.find().select('-passwordHash').lean();
    return docs.map((u) => ({
      ...u,
      id: String(u._id),
      assignedBusId: u.assignedBus ? String(u.assignedBus) : null,
    }));
  }
  const mem = await getMemory();
  return mem.users.map(({ passwordHash, ...safe }) => safe);
};

export const updateUserById = async (id, patch) => {
  if (isDatabaseConnected()) {
    const doc = await User.findByIdAndUpdate(id, patch, { new: true }).select('-passwordHash').lean();
    if (!doc) return null;
    return {
      ...doc,
      id: String(doc._id),
      assignedBusId: doc.assignedBus ? String(doc.assignedBus) : null,
    };
  }
  const mem = await getMemory();
  const idx = mem.users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  mem.users[idx] = { ...mem.users[idx], ...patch };
  const { passwordHash, ...safe } = mem.users[idx];
  return safe;
};

export const createBusRecord = async (payload) => {
  const seatingCapacity = Number(payload.seatingCapacity || 40);
  const standingCapacity = Number(payload.standingCapacity || 20);
  const permittedCapacity = seatingCapacity + standingCapacity;

  if (isDatabaseConnected()) {
    const stopsList =
      Array.isArray(payload.intermediateStops) && payload.intermediateStops.length >= 2
        ? payload.intermediateStops
        : [payload.origin, payload.destination];

    const routeDoc = await Route.create({
      routeNumber: payload.busNumber,
      routeName: payload.routeName || `${payload.origin} - ${payload.destination}`,
      origin: payload.origin,
      destination: payload.destination,
      corridorTag: payload.corridorWindow || '09:00 AM',
      stops: stopsList.map((stopName, index) => ({
        stopName,
        sequence: index + 1,
      })),
    });

    const doc = await Bus.create({
      busNumber: payload.busNumber,
      fleetCode: payload.fleetCode || `TN-01-N-${Math.floor(1000 + Math.random() * 9000)}`,
      serviceType: payload.serviceType || 'Ordinary Fare',
      route: routeDoc._id,
      routeName: payload.routeName || `${payload.origin} - ${payload.destination}`,
      origin: payload.origin,
      destination: payload.destination,
      seatingCapacity,
      standingCapacity,
      permittedCapacity,
      accessibleSeatsTotal: Number(payload.accessibleSeatsTotal ?? 4),
      accessibleSeatsAvailable: Number(payload.accessibleSeatsTotal ?? 4),
      currentLocation: {
        stopName: payload.origin,
        isSimulated: true,
      },
    });

    const scheduleDoc = await Schedule.create({
      bus: doc._id,
      route: routeDoc._id,
      scheduledDeparture: payload.scheduledDeparture || '09:15 AM',
      scheduledArrival: payload.scheduledArrival || '09:45 AM',
      estimatedArrival: payload.estimatedArrival || payload.scheduledArrival || '09:45 AM',
      corridorWindow: payload.corridorWindow || '09:00 AM',
      activeDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    });

    const tripDoc = await Trip.create({
      bus: doc._id,
      route: routeDoc._id,
      schedule: scheduleDoc._id,
      tripStatus: 'scheduled',
    });

    return formatMongoBus(doc, routeDoc, scheduleDoc, tripDoc);
  }

  const mem = await getMemory();
  const newBus = enrichBusCrowdMetrics({
    id: `bus-${payload.busNumber.toLowerCase()}-${Date.now()}`,
    busNumber: payload.busNumber,
    fleetCode: payload.fleetCode || `TN-01-N-${Math.floor(1000 + Math.random() * 9000)}`,
    serviceType: payload.serviceType || 'Ordinary Fare',
    routeName: payload.routeName || `${payload.origin} - ${payload.destination}`,
    origin: payload.origin,
    destination: payload.destination,
    selectedStop: payload.origin,
    corridorWindow: payload.corridorWindow || '09:00 AM',
    scheduledDeparture: payload.scheduledDeparture || '09:15 AM',
    scheduledArrival: payload.scheduledArrival || '09:45 AM',
    estimatedArrival: payload.scheduledArrival || '09:45 AM',
    estimatedTravelMinutes: 30,
    seatingCapacity,
    standingCapacity,
    permittedCapacity,
    sittingPassengers: 0,
    standingPassengers: 0,
    currentPassengers: 0,
    sensorPassengerCount: 0,
    sensorDiscrepancyFlag: false,
    sensorStatus: 'sample_ready',
    gpsStatus: 'sample_location',
    accessibleSeatsTotal: Number(payload.accessibleSeatsTotal ?? 4),
    accessibleSeatsAvailable: Number(payload.accessibleSeatsTotal ?? 4),
    projectedBoardingNextStops: 4,
    projectedAlightingNextStops: 2,
    currentLocation: payload.origin,
    distanceFromStopKm: 1.0,
    routeProgressPercent: 0,
    isSimulated: true,
    trafficStatus: 'Normal Flow',
    trafficDelayMinutes: 0,
    serviceStatus: 'Running',
    tripStatus: 'scheduled',
    intermediateStops: payload.intermediateStops || [payload.origin, payload.destination],
  });
  mem.buses.push(newBus);
  return newBus;
};

export const updateBusById = async (id, patch) => {
  if (isDatabaseConnected()) {
    const existing = await Bus.findById(id).lean();
    if (!existing) return null;

    const busPatch = { ...patch };
    if (patch.seatingCapacity !== undefined || patch.standingCapacity !== undefined) {
      const nextSeat = Number(patch.seatingCapacity ?? existing.seatingCapacity);
      const nextStand = Number(patch.standingCapacity ?? existing.standingCapacity);
      busPatch.seatingCapacity = nextSeat;
      busPatch.standingCapacity = nextStand;
      busPatch.permittedCapacity = nextSeat + nextStand;
    }

    if (
      patch.currentLocation !== undefined ||
      patch.distanceFromStopKm !== undefined ||
      patch.routeProgressPercent !== undefined ||
      patch.latitude !== undefined ||
      patch.longitude !== undefined ||
      patch.isSimulated !== undefined
    ) {
      busPatch.currentLocation = {
        ...(existing.currentLocation || {}),
        ...(typeof patch.currentLocation === 'string'
          ? { stopName: patch.currentLocation }
          : patch.currentLocation || {}),
        ...(patch.distanceFromStopKm !== undefined
          ? { distanceFromStopKm: Number(patch.distanceFromStopKm) }
          : {}),
        ...(patch.routeProgressPercent !== undefined
          ? { routeProgressPercent: Number(patch.routeProgressPercent) }
          : {}),
        ...(patch.latitude !== undefined ? { latitude: Number(patch.latitude) } : {}),
        ...(patch.longitude !== undefined ? { longitude: Number(patch.longitude) } : {}),
        ...(patch.isSimulated !== undefined ? { isSimulated: Boolean(patch.isSimulated) } : {}),
      };
      delete busPatch.distanceFromStopKm;
      delete busPatch.routeProgressPercent;
      delete busPatch.latitude;
      delete busPatch.longitude;
      delete busPatch.isSimulated;
    }

    delete busPatch.tripStatus;
    delete busPatch.scheduledDeparture;
    delete busPatch.scheduledArrival;
    delete busPatch.estimatedArrival;

    const doc = await Bus.findByIdAndUpdate(id, busPatch, { new: true }).lean();
    if (!doc) return null;

    if (
      patch.scheduledDeparture !== undefined ||
      patch.scheduledArrival !== undefined ||
      patch.estimatedArrival !== undefined
    ) {
      const schedUpdate = {};
      if (patch.scheduledDeparture !== undefined) schedUpdate.scheduledDeparture = patch.scheduledDeparture;
      if (patch.scheduledArrival !== undefined) schedUpdate.scheduledArrival = patch.scheduledArrival;
      if (patch.estimatedArrival !== undefined) schedUpdate.estimatedArrival = patch.estimatedArrival;
      await Schedule.findOneAndUpdate({ bus: doc._id }, schedUpdate, { upsert: true });
    }

    if (patch.tripStatus !== undefined) {
      await Trip.findOneAndUpdate(
        { bus: doc._id },
        {
          tripStatus: patch.tripStatus,
          ...(patch.tripStatus === 'completed' ? { completedAt: new Date() } : {}),
        },
        { upsert: true }
      );
    }

    const [routeDoc, scheduleDoc, tripDoc] = await Promise.all([
      doc.route ? Route.findById(doc.route).lean() : null,
      Schedule.findOne({ bus: doc._id }).lean(),
      Trip.findOne({ bus: doc._id }).lean(),
    ]);

    return formatMongoBus(doc, routeDoc, scheduleDoc, tripDoc);
  }
  const mem = await getMemory();
  const idx = mem.buses.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  const merged = { ...mem.buses[idx], ...patch };
  if (patch.seatingCapacity !== undefined || patch.standingCapacity !== undefined) {
    merged.permittedCapacity = Number(merged.seatingCapacity) + Number(merged.standingCapacity);
  }
  mem.buses[idx] = enrichBusCrowdMetrics(merged);
  return mem.buses[idx];
};

export const deleteBusById = async (id) => {
  if (isDatabaseConnected()) {
    const res = await Bus.findByIdAndDelete(id);
    return Boolean(res);
  }
  const mem = await getMemory();
  const prevLen = mem.buses.length;
  mem.buses = mem.buses.filter((b) => b.id !== id);
  return mem.buses.length < prevLen;
};

export const recordConductorTicket = async ({
  busId,
  conductorId,
  gender,
  ticketCategory,
  boardingStop,
  destinationStop,
  passengerCount = 1,
}) => {
  const bus = await getBusById(busId);
  if (!bus) return null;

  const movement = calculatePassengerMovement(bus, passengerCount, 0);
  const fareAmount = ticketCategory === 'women_free' ? 0 : ticketCategory === 'concession' ? 5 * passengerCount : 15 * passengerCount;

  const updatedBus = await updateBusById(bus.id, {
    currentPassengers: movement.currentPassengers,
    sittingPassengers: movement.sittingPassengers,
    standingPassengers: movement.standingPassengers,
    accessibleSeatsAvailable: movement.accessibleSeatsAvailable,
  });

  const ticketRecord = {
    id: `ticket-${Date.now()}`,
    busId: bus.id,
    conductorId,
    gender,
    ticketCategory,
    boardingStop,
    destinationStop,
    passengerCount: Number(passengerCount),
    fareAmount,
    createdAt: new Date().toISOString(),
  };

  if (isDatabaseConnected()) {
    await Ticket.create({
      bus: bus.id,
      conductor: conductorId,
      gender,
      ticketCategory,
      boardingStop,
      destinationStop,
      passengerCount,
      fareAmount,
    });
    await PassengerCount.create({
      bus: bus.id,
      stopName: boardingStop,
      enteringCount: passengerCount,
      exitingCount: 0,
      conductorReportedCount: updatedBus.currentPassengers,
      sensorReportedCount: updatedBus.sensorPassengerCount,
      source: 'conductor',
      discrepancyFlag: updatedBus.sensorDiscrepancyFlag,
      discrepancyDifference: updatedBus.sensorDiscrepancyDifference,
      verificationStatus: updatedBus.sensorDiscrepancyFlag ? 'pending_verification' : 'matched',
    });
  } else {
    const mem = await getMemory();
    mem.tickets.unshift(ticketRecord);
  }

  return { bus: updatedBus, ticket: ticketRecord, movement };
};

export const recordPassengerMovement = async ({ busId, entering = 0, exiting = 0, stopName = '' }) => {
  const bus = await getBusById(busId);
  if (!bus) return null;

  const movement = calculatePassengerMovement(bus, entering, exiting);
  const updatedBus = await updateBusById(bus.id, {
    currentPassengers: movement.currentPassengers,
    sittingPassengers: movement.sittingPassengers,
    standingPassengers: movement.standingPassengers,
    accessibleSeatsAvailable: movement.accessibleSeatsAvailable,
  });

  if (isDatabaseConnected()) {
    await PassengerCount.create({
      bus: bus.id,
      stopName: stopName || bus.currentLocation,
      enteringCount: entering,
      exitingCount: exiting,
      conductorReportedCount: updatedBus.currentPassengers,
      sensorReportedCount: updatedBus.sensorPassengerCount,
      source: 'conductor',
      discrepancyFlag: updatedBus.sensorDiscrepancyFlag,
      discrepancyDifference: updatedBus.sensorDiscrepancyDifference,
      verificationStatus: updatedBus.sensorDiscrepancyFlag ? 'pending_verification' : 'matched',
    });
  }

  return { bus: updatedBus, movement };
};

export const listTicketsForBus = async (busId) => {
  if (isDatabaseConnected()) {
    const docs = await Ticket.find({ bus: busId }).sort({ createdAt: -1 }).limit(50).lean();
    return docs.map((t) => ({ ...t, id: String(t._id) }));
  }
  const mem = await getMemory();
  return mem.tickets.filter((t) => t.busId === busId).slice(0, 50);
};

export const getTicketStatsForBus = async (busId) => {
  const allTickets = isDatabaseConnected()
    ? await Ticket.find({ bus: busId }).lean()
    : (await getMemory()).tickets.filter((t) => t.busId === busId);

  return allTickets.reduce(
    (acc, t) => {
      const count = Number(t.passengerCount || 1);
      if (t.gender === 'male') acc.male += count;
      else if (t.gender === 'female') acc.female += count;
      else acc.other += count;

      if (t.ticketCategory === 'women_free') acc.women_free += count;
      else if (t.ticketCategory === 'concession') acc.concession += count;
      else acc.paid += count;

      acc.totalIssuedPassengers += count;
      return acc;
    },
    { male: 0, female: 0, other: 0, paid: 0, women_free: 0, concession: 0, totalIssuedPassengers: 0 }
  );
};

export const createBusAlert = async (payload) => {
  if (isDatabaseConnected()) {
    const doc = await BusAlert.create({
      bus: payload.busId || null,
      busNumber: payload.busNumber,
      issueType: payload.issueType || 'traffic_delay',
      severity: payload.severity || 'warning',
      title: payload.title,
      description: payload.description,
      alternativeRoute: payload.alternativeRoute || '',
      delayMinutes: Number(payload.delayMinutes || 0),
      isActive: true,
    });
    await Notification.create({
      targetRole: 'passenger',
      bus: payload.busId || null,
      title: payload.title,
      message: payload.description,
      type: payload.issueType === 'route_diversion' ? 'diversion' : 'delay',
    });
    return { ...doc.toObject(), id: String(doc._id), updatedAt: 'Just now' };
  }

  const mem = await getMemory();
  const alert = {
    id: `alert-${Date.now()}`,
    busId: payload.busId || null,
    busNumber: payload.busNumber,
    issueType: payload.issueType || 'traffic_delay',
    severity: payload.severity || 'warning',
    title: payload.title,
    description: payload.description,
    alternativeRoute: payload.alternativeRoute || '',
    delayMinutes: Number(payload.delayMinutes || 0),
    isActive: true,
    updatedAt: 'Just now',
  };
  mem.alerts.unshift(alert);
  return alert;
};

export const resolveAlertById = async (alertId) => {
  if (isDatabaseConnected()) {
    const doc = await BusAlert.findByIdAndUpdate(alertId, { isActive: false }, { new: true }).lean();
    return doc ? { ...doc, id: String(doc._id) } : null;
  }
  const mem = await getMemory();
  const idx = mem.alerts.findIndex((a) => a.id === alertId);
  if (idx === -1) return null;
  mem.alerts[idx].isActive = false;
  return mem.alerts[idx];
};

export const recordApcSensorEvent = async ({ busId, entering = 0, exiting = 0, stopName = '' }) => {
  const bus = await getBusById(busId);
  if (!bus) return null;

  const nextSensorCount = Math.max(
    0,
    Math.min(bus.permittedCapacity, (bus.sensorPassengerCount ?? bus.currentPassengers) + Number(entering) - Number(exiting))
  );
  const difference = nextSensorCount - bus.currentPassengers;
  const discrepancyFlag = Math.abs(difference) > 0;

  const updatedBus = await updateBusById(bus.id, {
    sensorPassengerCount: nextSensorCount,
    sensorDiscrepancyFlag: discrepancyFlag,
  });

  const snapshot = {
    id: `pc-${Date.now()}`,
    busId: bus.id,
    busNumber: bus.busNumber,
    stopName: stopName || bus.currentLocation,
    enteringCount: Number(entering),
    exitingCount: Number(exiting),
    conductorReportedCount: bus.currentPassengers,
    sensorReportedCount: nextSensorCount,
    source: 'apc_sensor',
    discrepancyFlag,
    discrepancyDifference: difference,
    verificationStatus: discrepancyFlag ? 'pending_verification' : 'matched',
    createdAt: new Date().toISOString(),
  };

  if (isDatabaseConnected()) {
    await PassengerCount.create({
      bus: bus.id,
      stopName: snapshot.stopName,
      enteringCount: snapshot.enteringCount,
      exitingCount: snapshot.exitingCount,
      conductorReportedCount: snapshot.conductorReportedCount,
      sensorReportedCount: snapshot.sensorReportedCount,
      source: 'apc_sensor',
      discrepancyFlag,
      discrepancyDifference: difference,
      verificationStatus: snapshot.verificationStatus,
    });
  } else {
    const mem = await getMemory();
    mem.passengerCounts.unshift(snapshot);
  }

  return { bus: updatedBus, snapshot };
};

export const listDiscrepancyLogs = async () => {
  if (isDatabaseConnected()) {
    const docs = await PassengerCount.find({ discrepancyFlag: true }).sort({ createdAt: -1 }).limit(20).lean();
    return docs.map((d) => ({ ...d, id: String(d._id) }));
  }
  const mem = await getMemory();
  return mem.passengerCounts.filter((p) => p.discrepancyFlag);
};

export const verifySensorDiscrepancy = async (busId) => {
  const bus = await getBusById(busId);
  if (!bus) return null;

  const updatedBus = await updateBusById(bus.id, {
    sensorPassengerCount: bus.currentPassengers,
    sensorDiscrepancyFlag: false,
  });

  if (isDatabaseConnected()) {
    await PassengerCount.updateMany(
      { bus: bus.id, discrepancyFlag: true },
      { verificationStatus: 'verified', discrepancyFlag: false }
    );
  } else {
    const mem = await getMemory();
    mem.passengerCounts = mem.passengerCounts.map((p) =>
      p.busId === bus.id ? { ...p, discrepancyFlag: false, verificationStatus: 'verified' } : p
    );
  }

  return updatedBus;
};

export const getDbMode = () => (isDatabaseConnected() ? 'mongodb' : 'memory-sample');
