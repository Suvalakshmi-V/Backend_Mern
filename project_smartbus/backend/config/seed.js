import dotenv from 'dotenv';
import { connectDatabase, isDatabaseConnected } from './db.js';
import { createSeedData } from './seedData.js';
import User from '../models/User.js';
import BusStop from '../models/BusStop.js';
import Route from '../models/Route.js';
import Bus from '../models/Bus.js';
import Schedule from '../models/Schedule.js';
import Trip from '../models/Trip.js';
import Ticket from '../models/Ticket.js';
import PassengerCount from '../models/PassengerCount.js';
import BusAlert from '../models/BusAlert.js';
import Notification from '../models/Notification.js';

dotenv.config();

/**
 * Populates MongoDB collections if empty. Safe to run repeatedly.
 */
export const seedMongoIfEmpty = async () => {
  if (!isDatabaseConnected()) {
    return false;
  }

  const existingBusCount = await Bus.countDocuments();
  if (existingBusCount > 0) {
    return true;
  }

  const seed = await createSeedData();

  const stopDocs = await BusStop.insertMany(
    seed.stops.map((stop) => ({
      name: stop.name,
      code: stop.code,
      area: stop.area,
      latitude: stop.latitude,
      longitude: stop.longitude,
      routesServed: stop.routesServed,
    }))
  );
  const stopMap = new Map(stopDocs.map((doc) => [doc.name, doc._id]));

  const routeDocs = await Route.insertMany(
    seed.routes.map((route) => ({
      routeNumber: route.routeNumber,
      routeName: route.routeName,
      origin: route.origin,
      destination: route.destination,
      corridorTag: route.corridorTag,
      totalDistanceKm: route.totalDistanceKm,
      estimatedDurationMinutes: route.estimatedDurationMinutes,
      alternativeRouteNote: route.alternativeRouteNote,
      stops: route.stops.map((s) => ({
        stop: stopMap.get(s.stopName) || null,
        stopName: s.stopName,
        sequence: s.sequence,
        distanceFromStartKm: s.distanceFromStartKm,
        estimatedMinutesFromStart: s.estimatedMinutesFromStart,
        avgBoardingCount: s.avgBoardingCount,
        avgAlightingCount: s.avgAlightingCount,
      })),
    }))
  );
  const routeMap = new Map(routeDocs.map((doc) => [doc.routeNumber, doc._id]));

  const busDocs = await Bus.insertMany(
    seed.buses.map((bus) => ({
      busNumber: bus.busNumber,
      fleetCode: bus.fleetCode,
      serviceType: bus.serviceType,
      route: routeMap.get(bus.busNumber) || null,
      routeName: bus.routeName,
      origin: bus.origin,
      destination: bus.destination,
      seatingCapacity: bus.seatingCapacity,
      standingCapacity: bus.standingCapacity,
      permittedCapacity: bus.permittedCapacity,
      accessibleSeatsTotal: bus.accessibleSeatsTotal,
      accessibleSeatsAvailable: bus.accessibleSeatsAvailable,
      sittingPassengers: bus.sittingPassengers,
      standingPassengers: bus.standingPassengers,
      currentPassengers: bus.currentPassengers,
      sensorPassengerCount: bus.sensorPassengerCount,
      sensorDiscrepancyFlag: bus.sensorDiscrepancyFlag,
      sensorStatus: bus.sensorStatus,
      gpsStatus: bus.gpsStatus,
      currentLocation: {
        stopName: bus.currentLocation,
        latitude: bus.latitude,
        longitude: bus.longitude,
        distanceFromStopKm: bus.distanceFromStopKm,
        routeProgressPercent: bus.routeProgressPercent,
        isSimulated: true,
      },
      trafficStatus: bus.trafficStatus,
      trafficDelayMinutes: bus.trafficDelayMinutes,
      serviceStatus: bus.serviceStatus,
    }))
  );

  const busIdMap = new Map();
  seed.buses.forEach((seedBus, index) => {
    busIdMap.set(seedBus.id, busDocs[index]._id);
  });

  const userDocs = await User.insertMany(
    seed.users.map((user) => ({
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role,
      employeeId: user.employeeId,
      assignedBus: user.assignedBusId ? busIdMap.get(user.assignedBusId) : null,
      isActive: user.isActive,
    }))
  );

  const conductorUser = userDocs.find((u) => u.role === 'conductor');
  const driverUser = userDocs.find((u) => u.role === 'driver');

  await Schedule.insertMany(
    seed.buses.map((bus, idx) => ({
      bus: busDocs[idx]._id,
      route: routeMap.get(bus.busNumber) || null,
      scheduledDeparture: bus.scheduledDeparture,
      scheduledArrival: bus.scheduledArrival,
      estimatedArrival: bus.estimatedArrival,
      corridorWindow: bus.corridorWindow,
      activeDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    }))
  );

  await Trip.insertMany(
    seed.buses.map((bus, idx) => ({
      bus: busDocs[idx]._id,
      route: routeMap.get(bus.busNumber) || null,
      driver: driverUser?._id || null,
      conductor: conductorUser?._id || null,
      tripStatus: bus.tripStatus || 'in_progress',
      currentStopIndex: 0,
    }))
  );

  await BusAlert.insertMany(
    seed.alerts.map((alert) => ({
      bus: alert.busId ? busIdMap.get(alert.busId) : null,
      busNumber: alert.busNumber,
      issueType: alert.issueType,
      severity: alert.severity,
      title: alert.title,
      description: alert.description,
      alternativeRoute: alert.alternativeRoute,
      delayMinutes: alert.delayMinutes,
      isActive: alert.isActive,
    }))
  );

  await Ticket.insertMany(
    seed.tickets.map((t) => ({
      bus: busIdMap.get(t.busId) || busDocs[0]._id,
      conductor: conductorUser?._id || null,
      gender: t.gender,
      ticketCategory: t.ticketCategory,
      boardingStop: t.boardingStop,
      destinationStop: t.destinationStop,
      passengerCount: t.passengerCount,
      fareAmount: t.fareAmount,
    }))
  );

  await PassengerCount.insertMany(
    seed.passengerCounts.map((pc) => ({
      bus: busIdMap.get(pc.busId) || busDocs[0]._id,
      stopName: pc.stopName,
      enteringCount: pc.enteringCount,
      exitingCount: pc.exitingCount,
      conductorReportedCount: pc.conductorReportedCount,
      sensorReportedCount: pc.sensorReportedCount,
      source: pc.source,
      discrepancyFlag: pc.discrepancyFlag,
      discrepancyDifference: pc.discrepancyDifference,
      verificationStatus: pc.verificationStatus,
    }))
  );

  await Notification.create({
    targetRole: 'passenger',
    bus: busDocs[2]._id,
    title: 'Low Crowd Bus Available for T. Nagar',
    message: 'Bus 47A and Bus 19B have 26+ available seats for the 09:00 AM T. Nagar corridor.',
    type: 'crowd_update',
  });

  console.log('[DB] Seeded initial SmartBus MongoDB collections');
  return true;
};

if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smartbus';
  connectDatabase(uri)
    .then(async (connected) => {
      if (!connected) {
        console.error('[DB] Cannot run CLI seed: MongoDB is unreachable.');
        process.exit(1);
      }
      await seedMongoIfEmpty();
      process.exit(0);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
