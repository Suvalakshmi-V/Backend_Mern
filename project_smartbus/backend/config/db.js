import mongoose from 'mongoose';

let dbConnected = false;

/**
 * Connects to MongoDB when available; records connection state cleanly so the server
 * can report real DB status and fall back to in-memory sample mode if MongoDB is offline.
 */
export const connectDatabase = async (mongoUri) => {
  if (!mongoUri) {
    dbConnected = false;
    return false;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2500,
    });
    dbConnected = true;
    console.log('[DB] Connected to MongoDB');
    return true;
  } catch (error) {
    dbConnected = false;
    console.warn(`[DB] MongoDB unavailable (${error.message}). Running in memory-sample mode.`);
    return false;
  }
};

export const isDatabaseConnected = () => dbConnected && mongoose.connection.readyState === 1;
