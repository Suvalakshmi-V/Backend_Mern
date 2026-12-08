import {
  listBuses,
  getBusById,
  getCorridorComparison,
  listStops,
  listRoutes,
  listAlerts,
  createBusRecord,
  updateBusById,
  deleteBusById,
} from '../services/dataStore.js';
import { broadcastBusUpdate } from '../socket/socketHandler.js';

export const getBuses = async (req, res) => {
  try {
    const { busNumber, origin, destination, stop, crowdLevel } = req.query;
    const buses = await listBuses({ busNumber, origin, destination, stop, crowdLevel });
    return res.json({ buses });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch buses' });
  }
};

export const getSingleBus = async (req, res) => {
  try {
    const bus = await getBusById(req.params.id);
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }
    const alerts = (await listAlerts()).filter(
      (a) => a.busId === bus.id || a.busNumber.includes(bus.busNumber)
    );
    return res.json({ bus, alerts });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch bus details' });
  }
};

export const compareCorridor = async (req, res) => {
  try {
    const destination = req.query.destination || 'T. Nagar';
    const buses = await getCorridorComparison(destination);
    return res.json({ destination, buses });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to compare corridor buses' });
  }
};

export const getStops = async (_req, res) => {
  try {
    const stops = await listStops();
    return res.json({ stops });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch stops' });
  }
};

export const getRoutes = async (_req, res) => {
  try {
    const routes = await listRoutes();
    return res.json({ routes });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch routes' });
  }
};

export const getAlerts = async (_req, res) => {
  try {
    const alerts = await listAlerts();
    return res.json({ alerts });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch alerts' });
  }
};

export const createBus = async (req, res) => {
  try {
    const { busNumber, origin, destination } = req.body;
    if (!busNumber || !origin || !destination) {
      return res.status(400).json({ error: 'busNumber, origin, and destination are required' });
    }
    const bus = await createBusRecord(req.body);
    broadcastBusUpdate(req.app, bus);
    return res.status(201).json({ bus });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to create bus' });
  }
};

export const updateBus = async (req, res) => {
  try {
    const bus = await updateBusById(req.params.id, req.body);
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }
    broadcastBusUpdate(req.app, bus);
    return res.json({ bus });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to update bus' });
  }
};

export const removeBus = async (req, res) => {
  try {
    const removed = await deleteBusById(req.params.id);
    if (!removed) {
      return res.status(404).json({ error: 'Bus not found' });
    }
    return res.json({ deleted: true, id: req.params.id });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to delete bus' });
  }
};
