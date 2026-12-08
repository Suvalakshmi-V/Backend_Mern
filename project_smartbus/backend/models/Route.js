import mongoose from 'mongoose';

const routeStopSchema = new mongoose.Schema(
  {
    stop: { type: mongoose.Schema.Types.ObjectId, ref: 'BusStop' },
    stopName: { type: String, required: true },
    sequence: { type: Number, required: true },
    distanceFromStartKm: { type: Number, default: 0 },
    estimatedMinutesFromStart: { type: Number, default: 0 },
    avgBoardingCount: { type: Number, default: 3 },
    avgAlightingCount: { type: Number, default: 2 },
  },
  { _id: false }
);

const routeSchema = new mongoose.Schema(
  {
    routeNumber: { type: String, required: true, unique: true, trim: true },
    routeName: { type: String, required: true, trim: true },
    origin: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    corridorTag: { type: String, default: '' },
    totalDistanceKm: { type: Number, default: 0 },
    estimatedDurationMinutes: { type: Number, default: 30 },
    stops: [routeStopSchema],
    alternativeRouteNote: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Route', routeSchema);
