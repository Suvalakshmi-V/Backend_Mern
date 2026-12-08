import mongoose from 'mongoose';

/**
 * Tracks occupancy snapshots from conductor records and future automatic door sensors,
 * flagging discrepancies for verification rather than silently trusting either source.
 */
const passengerCountSchema = new mongoose.Schema(
  {
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: true },
    trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', default: null },
    stopName: { type: String, default: '' },
    enteringCount: { type: Number, default: 0, min: 0 },
    exitingCount: { type: Number, default: 0, min: 0 },
    conductorReportedCount: { type: Number, required: true, min: 0 },
    sensorReportedCount: { type: Number, default: null },
    source: {
      type: String,
      enum: ['conductor', 'apc_sensor', 'reconciled'],
      default: 'conductor',
    },
    discrepancyFlag: { type: Boolean, default: false },
    discrepancyDifference: { type: Number, default: 0 },
    verificationStatus: {
      type: String,
      enum: ['matched', 'pending_verification', 'verified'],
      default: 'matched',
    },
  },
  { timestamps: true }
);

export default mongoose.model('PassengerCount', passengerCountSchema);
