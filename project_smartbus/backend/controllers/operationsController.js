import {
  getBusById,
  listBuses,
  listRoutes,
  listAlerts,
  listUsers,
  updateUserById,
  updateBusById,
  recordConductorTicket,
  recordPassengerMovement,
  listTicketsForBus,
  getTicketStatsForBus,
  createBusAlert,
  resolveAlertById,
  recordApcSensorEvent,
  listDiscrepancyLogs,
  verifySensorDiscrepancy,
} from '../services/dataStore.js';
import {
  broadcastBusUpdate,
  broadcastAlertCreated,
  broadcastAlertResolved,
} from '../socket/socketHandler.js';

const resolveStaffBus = async (req) => {
  const requestedId = req.query.busId || req.body?.busId || req.user?.assignedBusId || '47A';
  return getBusById(requestedId);
};

// ---------------- CONDUCTOR OPERATIONS ----------------

export const getConductorAssignedBus = async (req, res) => {
  try {
    const bus = await resolveStaffBus(req);
    if (!bus) {
      return res.status(404).json({ error: 'Assigned bus not found' });
    }
    const [recentTickets, ticketStats] = await Promise.all([
      listTicketsForBus(bus.id),
      getTicketStatsForBus(bus.id),
    ]);
    return res.json({ bus, recentTickets, ticketStats });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to load conductor bus' });
  }
};

export const issueConductorTicket = async (req, res) => {
  try {
    const { gender, ticketCategory, boardingStop, destinationStop, passengerCount } = req.body;
    if (!gender || !ticketCategory || !boardingStop || !destinationStop) {
      return res.status(400).json({
        error: 'gender, ticketCategory, boardingStop, and destinationStop are required',
      });
    }

    const bus = await resolveStaffBus(req);
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }

    const result = await recordConductorTicket({
      busId: bus.id,
      conductorId: req.user.id,
      gender,
      ticketCategory,
      boardingStop,
      destinationStop,
      passengerCount: Number(passengerCount || 1),
    });

    const ticketStats = await getTicketStatsForBus(bus.id);
    broadcastBusUpdate(req.app, result.bus);
    return res.status(201).json({ ...result, ticketStats });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to issue ticket' });
  }
};

export const updatePassengerEntryExit = async (req, res) => {
  try {
    const { entering = 0, exiting = 0, stopName = '' } = req.body;
    const bus = await resolveStaffBus(req);
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }

    const result = await recordPassengerMovement({
      busId: bus.id,
      entering: Number(entering),
      exiting: Number(exiting),
      stopName,
    });

    broadcastBusUpdate(req.app, result.bus);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to update passenger movement' });
  }
};

// ---------------- DRIVER OPERATIONS ----------------

export const getDriverAssignedBus = async (req, res) => {
  try {
    const bus = await resolveStaffBus(req);
    if (!bus) {
      return res.status(404).json({ error: 'Assigned bus not found' });
    }
    const alerts = (await listAlerts()).filter(
      (a) => a.busId === bus.id || a.busNumber.includes(bus.busNumber)
    );
    return res.json({ bus, alerts });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to load driver dashboard' });
  }
};

export const updateDriverTripStatus = async (req, res) => {
  try {
    const { tripStatus, serviceStatus, currentLocation, routeProgressPercent } = req.body;
    const bus = await resolveStaffBus(req);
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }

    const patch = {};
    if (tripStatus) patch.tripStatus = tripStatus;
    if (serviceStatus) patch.serviceStatus = serviceStatus;
    if (currentLocation) patch.currentLocation = currentLocation;
    if (routeProgressPercent !== undefined) patch.routeProgressPercent = Number(routeProgressPercent);

    const updatedBus = await updateBusById(bus.id, patch);
    broadcastBusUpdate(req.app, updatedBus);
    return res.json({ bus: updatedBus });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to update trip status' });
  }
};

export const reportDriverIssue = async (req, res) => {
  try {
    const { issueType, severity, title, description, delayMinutes = 0, alternativeRoute = '' } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: 'Issue title and description are required' });
    }

    const bus = await resolveStaffBus(req);
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }

    const serviceStatusMap = {
      breakdown: 'Breakdown',
      route_diversion: 'Diverted',
      cancellation: 'Cancelled',
      traffic_delay: 'Delayed',
    };

    const nextServiceStatus = serviceStatusMap[issueType] || bus.serviceStatus;
    const nextDelay = Number(delayMinutes || 0);
    const nextTraffic =
      nextDelay >= 8 ? 'Heavy Traffic' : nextDelay >= 4 ? 'Moderate Traffic' : bus.trafficStatus;

    const updatedBus = await updateBusById(bus.id, {
      serviceStatus: nextServiceStatus,
      trafficDelayMinutes: nextDelay,
      trafficStatus: nextTraffic,
    });

    const alert = await createBusAlert({
      busId: bus.id,
      busNumber: bus.busNumber,
      issueType: issueType || 'traffic_delay',
      severity: severity || (issueType === 'breakdown' ? 'critical' : 'warning'),
      title,
      description,
      alternativeRoute,
      delayMinutes: nextDelay,
    });

    broadcastBusUpdate(req.app, updatedBus);
    broadcastAlertCreated(req.app, alert);

    return res.status(201).json({ bus: updatedBus, alert });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to report issue' });
  }
};

// ---------------- ADMIN OPERATIONS ----------------

export const getAdminOverview = async (_req, res) => {
  try {
    const [buses, routes, alerts, users, discrepancies] = await Promise.all([
      listBuses(),
      listRoutes(),
      listAlerts(true),
      listUsers(),
      listDiscrepancyLogs(),
    ]);

    const totalPassengers = buses.reduce((sum, b) => sum + b.currentPassengers, 0);
    const totalCapacity = buses.reduce((sum, b) => sum + b.permittedCapacity, 0);
    const crowdBreakdown = {
      low: buses.filter((b) => b.crowdLevel === 'Low Crowd').length,
      moderate: buses.filter((b) => b.crowdLevel === 'Moderate Crowd').length,
      high: buses.filter((b) => b.crowdLevel === 'High Crowd').length,
    };

    return res.json({
      metrics: {
        activeBuses: buses.filter((b) => b.serviceStatus !== 'Cancelled').length,
        totalBuses: buses.length,
        totalRoutes: routes.length,
        totalPassengers,
        totalCapacity,
        crowdBreakdown,
        activeAlerts: alerts.filter((a) => a.isActive).length,
        pendingSensorFlags: buses.filter((b) => b.sensorDiscrepancyFlag).length,
      },
      buses,
      routes,
      alerts,
      users,
      discrepancies,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to load admin overview' });
  }
};

export const adminUpdateUser = async (req, res) => {
  try {
    const user = await updateUserById(req.params.id, req.body);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to update user' });
  }
};

export const adminCreateAlert = async (req, res) => {
  try {
    const { busNumber, title, description } = req.body;
    if (!busNumber || !title || !description) {
      return res.status(400).json({ error: 'busNumber, title, and description are required' });
    }
    const alert = await createBusAlert(req.body);
    broadcastAlertCreated(req.app, alert);
    return res.status(201).json({ alert });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to create alert' });
  }
};

export const adminResolveAlert = async (req, res) => {
  try {
    const alert = await resolveAlertById(req.params.id);
    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }
    broadcastAlertResolved(req.app, alert.id);
    return res.json({ alert });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to resolve alert' });
  }
};

export const adminVerifySensorFlag = async (req, res) => {
  try {
    const bus = await verifySensorDiscrepancy(req.params.busId);
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }
    broadcastBusUpdate(req.app, bus);
    return res.json({ bus });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to verify sensor discrepancy' });
  }
};

// ---------------- INTEGRATIONS (GPS, APC SENSORS, TRAFFIC) ----------------

export const updateGpsSampleLocation = async (req, res) => {
  try {
    const {
      busId,
      currentLocation,
      distanceFromStopKm,
      routeProgressPercent,
      latitude,
      longitude,
      isSimulated = true,
    } = req.body;

    const bus = await getBusById(busId || 'bus-47a-03');
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }

    const updatedBus = await updateBusById(bus.id, {
      currentLocation: currentLocation || bus.currentLocation,
      distanceFromStopKm:
        distanceFromStopKm !== undefined ? Number(distanceFromStopKm) : bus.distanceFromStopKm,
      routeProgressPercent:
        routeProgressPercent !== undefined ? Number(routeProgressPercent) : bus.routeProgressPercent,
      latitude: latitude !== undefined ? Number(latitude) : bus.latitude,
      longitude: longitude !== undefined ? Number(longitude) : bus.longitude,
      isSimulated: Boolean(isSimulated),
      gpsStatus: isSimulated ? 'sample_location' : 'hardware_connected',
    });

    broadcastBusUpdate(req.app, updatedBus);
    return res.json({ bus: updatedBus });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to update GPS location' });
  }
};

export const postApcDoorSensorEvent = async (req, res) => {
  try {
    const { busId, entering = 0, exiting = 0, stopName = '' } = req.body;
    const result = await recordApcSensorEvent({
      busId: busId || 'bus-47a-03',
      entering: Number(entering),
      exiting: Number(exiting),
      stopName,
    });
    if (!result) {
      return res.status(404).json({ error: 'Bus not found' });
    }

    broadcastBusUpdate(req.app, result.bus);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to process sensor event' });
  }
};

export const updateTrafficCondition = async (req, res) => {
  try {
    const { busId, trafficStatus, trafficDelayMinutes, estimatedArrival } = req.body;
    const bus = await getBusById(busId || 'bus-47a-03');
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }

    const updatedBus = await updateBusById(bus.id, {
      trafficStatus: trafficStatus || bus.trafficStatus,
      trafficDelayMinutes:
        trafficDelayMinutes !== undefined ? Number(trafficDelayMinutes) : bus.trafficDelayMinutes,
      estimatedArrival: estimatedArrival || bus.estimatedArrival,
      serviceStatus: Number(trafficDelayMinutes) >= 5 ? 'Delayed' : 'Running',
    });

    broadcastBusUpdate(req.app, updatedBus);
    return res.json({ bus: updatedBus });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to update traffic condition' });
  }
};
