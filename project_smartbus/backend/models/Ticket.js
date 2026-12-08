import mongoose from 'mongoose';

/**
 * Ticket model stores gender and ticket category separately so Tamil Nadu
 * women's free travel tickets and paid/concession fares are tracked accurately.
 */
const ticketSchema = new mongoose.Schema(
  {
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: true },
    trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', default: null },
    conductor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
      required: true,
    },
    ticketCategory: {
      type: String,
      enum: ['paid', 'women_free', 'concession'],
      required: true,
    },
    boardingStop: { type: String, required: true, trim: true },
    destinationStop: { type: String, required: true, trim: true },
    passengerCount: { type: Number, default: 1, min: 1 },
    fareAmount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Ticket', ticketSchema);
