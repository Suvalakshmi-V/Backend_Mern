import http from 'http';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Server as SocketIOServer } from 'socket.io';
import { connectDatabase, isDatabaseConnected } from './config/db.js';
import { seedMongoIfEmpty } from './config/seed.js';
import { initStore, getDbMode } from './services/dataStore.js';
import { registerSocketHandlers } from './socket/socketHandler.js';
import authRoutes from './routes/authRoutes.js';
import busRoutes from './routes/busRoutes.js';
import conductorRoutes from './routes/conductorRoutes.js';
import driverRoutes from './routes/driverRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import integrationRoutes from './routes/integrationRoutes.js';

dotenv.config();

export const createApp = () => {
  const app = express();
  const allowedOrigin = process.env.CLIENT_ORIGIN || '*';

  app.use(cors({ origin: allowedOrigin, credentials: true }));
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'SmartBus Backend',
      dbConnected: isDatabaseConnected(),
      dbMode: getDbMode(),
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/buses', busRoutes);
  app.use('/api/conductor', conductorRoutes);
  app.use('/api/driver', driverRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/integrations', integrationRoutes);

  app.use((err, _req, res, _next) => {
    console.error('[Server Error]', err);
    res.status(err.status || 500).json({
      error: err.message || 'Internal server error',
    });
  });

  return app;
};

export const startServer = async (port = process.env.PORT || 5000) => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smartbus';
  const connected = await connectDatabase(mongoUri);
  if (connected) {
    await seedMongoIfEmpty();
  } else {
    await initStore();
  }

  const app = createApp();
  const server = http.createServer(app);
  const io = new SocketIOServer(server, {
    cors: {
      origin: process.env.CLIENT_ORIGIN || '*',
      methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    },
  });

  app.set('io', io);
  registerSocketHandlers(io);

  return new Promise((resolve) => {
    server.listen(port, () => {
      console.log(`[Server] SmartBus API + Socket.IO running on port ${port} (${getDbMode()})`);
      resolve({ app, server, io });
    });
  });
};

if (process.argv[1] && process.argv[1].endsWith('server.js')) {
  startServer();
}
