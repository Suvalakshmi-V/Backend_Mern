import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema(
  {
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: true },
    route: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', default: null },
    schedule: { type: mongoose.Schema.Types.ObjectId, ref: 'Schedule', default: null },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    conductor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    tripStatus: {
      type: String,
      enum: ['scheduled', 'in_progress', 'completed', 'delayed', 'breakdown', 'diverted', 'cancelled'],
      default: 'in_progress',
    },
    currentStopIndex: { type: Number, default: 0 },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date, default: null },
    driverSafetyNote: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Trip', tripSchema);
