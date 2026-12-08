/**
 * Socket.IO connection and real-time event broadcaster for SmartBus.
 */
export const registerSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    socket.emit('connection:ready', {
      status: 'connected',
      timestamp: new Date().toISOString(),
    });

    socket.on('corridor:subscribe', (corridor) => {
      if (typeof corridor === 'string' && corridor.trim()) {
        socket.join(`corridor:${corridor.trim().toLowerCase()}`);
      }
    });

    socket.on('bus:subscribe', (busId) => {
      if (typeof busId === 'string' && busId.trim()) {
        socket.join(`bus:${busId.trim()}`);
      }
    });
  });
};

export const broadcastBusUpdate = (app, bus) => {
  const io = app.get('io');
  if (!io || !bus) return;
  io.emit('bus:updated', bus);
  io.to(`bus:${bus.id}`).emit('bus:detailUpdated', bus);
};

export const broadcastAlertCreated = (app, alert) => {
  const io = app.get('io');
  if (!io || !alert) return;
  io.emit('alert:created', alert);
};

export const broadcastAlertResolved = (app, alertId) => {
  const io = app.get('io');
  if (!io || !alertId) return;
  io.emit('alert:resolved', { id: alertId });
};
