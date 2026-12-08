import mongoose from 'mongoose';

const busSchema = new mongoose.Schema(
  {
    busNumber: { type: String, required: true, trim: true },
    fleetCode: { type: String, required: true, unique: true, trim: true },
    serviceType: {
      type: String,
      enum: ['Ordinary Fare', 'Deluxe Express', 'Express', 'Low-Floor Accessible'],
      default: 'Ordinary Fare',
    },
    route: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', default: null },
    routeName: { type: String, required: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    seatingCapacity: { type: Number, required: true, min: 1 },
    standingCapacity: { type: Number, required: true, min: 0 },
    permittedCapacity: { type: Number, required: true, min: 1 },
    accessibleSeatsTotal: { type: Number, default: 4, min: 0 },
    accessibleSeatsAvailable: { type: Number, default: 4, min: 0 },
    sittingPassengers: { type: Number, default: 0, min: 0 },
    standingPassengers: { type: Number, default: 0, min: 0 },
    currentPassengers: { type: Number, default: 0, min: 0 },
    sensorPassengerCount: { type: Number, default: 0, min: 0 },
    sensorDiscrepancyFlag: { type: Boolean, default: false },
    sensorStatus: {
      type: String,
      enum: ['not_connected', 'sample_ready', 'active'],
      default: 'sample_ready',
    },
    gpsStatus: {
      type: String,
      enum: ['sample_location', 'hardware_connected'],
      default: 'sample_location',
    },
    currentLocation: {
      stopName: { type: String, default: 'Depot' },
      latitude: { type: Number, default: 13.0067 },
      longitude: { type: Number, default: 80.2565 },
      distanceFromStopKm: { type: Number, default: 1.0 },
      routeProgressPercent: { type: Number, default: 25 },
      isSimulated: { type: Boolean, default: true },
    },
    trafficStatus: {
      type: String,
      enum: ['Normal Flow', 'Light Congestion', 'Moderate Traffic', 'Heavy Traffic'],
      default: 'Normal Flow',
    },
    trafficDelayMinutes: { type: Number, default: 0, min: 0 },
    serviceStatus: {
      type: String,
      enum: ['Running', 'Delayed', 'Breakdown', 'Diverted', 'Cancelled'],
      default: 'Running',
    },
    assignedConductor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    assignedDriver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Bus', busSchema);
