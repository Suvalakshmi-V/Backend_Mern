import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    targetRole: {
      type: String,
      enum: ['all', 'passenger', 'conductor', 'driver', 'admin'],
      default: 'passenger',
    },
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', default: null },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['crowd_update', 'delay', 'diversion', 'capacity_warning', 'system'],
      default: 'system',
    },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Notification', notificationSchema);
