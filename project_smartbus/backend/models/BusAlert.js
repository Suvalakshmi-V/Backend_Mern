import mongoose from 'mongoose';

const busAlertSchema = new mongoose.Schema(
  {
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', default: null },
    busNumber: { type: String, required: true },
    issueType: {
      type: String,
      enum: ['traffic_delay', 'breakdown', 'route_diversion', 'cancellation', 'peak_distribution', 'other'],
      default: 'traffic_delay',
    },
    severity: {
      type: String,
      enum: ['info', 'warning', 'diversion', 'critical'],
      default: 'info',
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    alternativeRoute: { type: String, default: '' },
    delayMinutes: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

export default mongoose.model('BusAlert', busAlertSchema);
