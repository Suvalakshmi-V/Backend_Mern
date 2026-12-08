import mongoose from 'mongoose';

const busStopSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, trim: true },
    area: { type: String, required: true, trim: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    isAccessibleBay: { type: Boolean, default: true },
    routesServed: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('BusStop', busStopSchema);
