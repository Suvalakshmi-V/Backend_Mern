import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema(
  {
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: true },
    route: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', default: null },
    scheduledDeparture: { type: String, required: true },
    scheduledArrival: { type: String, required: true },
    estimatedArrival: { type: String, required: true },
    corridorWindow: { type: String, default: '09:00 AM' },
    activeDays: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('Schedule', scheduleSchema);
