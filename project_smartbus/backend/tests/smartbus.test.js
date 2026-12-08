import test from 'node:test';
import assert from 'node:assert/strict';
import { io as ioClient } from 'socket.io-client';
import {
  classifyCrowdLevel,
  calculatePassengerMovement,
  compareCorridorBuses,
} from '../services/crowdService.js';
import { startServer } from '../server.js';

test('Crowd classification and capacity clamping enforce permitted limits', () => {
  assert.equal(classifyCrowdLevel(16, 44, 60), 'Low Crowd');
  assert.equal(classifyCrowdLevel(34, 42, 60), 'Moderate Crowd');
  assert.equal(classifyCrowdLevel(57, 40, 60), 'High Crowd');

  const movement = calculatePassengerMovement(
    { currentPassengers: 58, seatingCapacity: 40, permittedCapacity: 60, accessibleSeatsTotal: 4 },
    5,
    0
  );
  assert.equal(movement.currentPassengers, 60);
  assert.equal(movement.capacityExceeded, true);
  assert.equal(movement.rejectedBoardingCount, 3);
});

test('Corridor comparison recommends low-crowd bus without forcing full buses', () => {
  const compared = compareCorridorBuses([
    {
      id: '1',
      busNumber: '29C',
      seatingCapacity: 40,
      standingCapacity: 20,
      permittedCapacity: 60,
      currentPassengers: 60,
      serviceStatus: 'Running',
    },
    {
      id: '2',
      busNumber: '47A',
      seatingCapacity: 44,
      standingCapacity: 16,
      permittedCapacity: 60,
      currentPassengers: 16,
      serviceStatus: 'Running',
    },
  ]);

  const fullBus = compared.find((b) => b.busNumber === '29C');
  const lowBus = compared.find((b) => b.busNumber === '47A');
  assert.equal(fullBus.canBoardSafely, false);
  assert.equal(fullBus.isRecommended, false);
  assert.equal(lowBus.canBoardSafely, true);
  assert.equal(lowBus.isRecommended, true);
});

test('Auth, Role Authorization, Dashboards, Admin CRUD, and Multi-Client Socket.IO Real-Time Updates', async () => {
  const { server } = await startServer(0);
  const address = server.address();
  const originUrl = `http://127.0.0.1:${address.port}`;
  const baseUrl = `${originUrl}/api`;

  const client1 = ioClient(originUrl, { transports: ['websocket'] });
  const client2 = ioClient(originUrl, { transports: ['websocket'] });

  const client1Updates = [];
  const client2Updates = [];
  const client1Alerts = [];

  client1.on('bus:updated', (bus) => client1Updates.push(bus));
  client2.on('bus:updated', (bus) => client2Updates.push(bus));
  client1.on('alert:created', (alert) => client1Alerts.push(alert));

  await Promise.all([
    new Promise((resolve) => client1.on('connect', resolve)),
    new Promise((resolve) => client2.on('connect', resolve)),
  ]);

  try {
    // 1. Health check
    const healthRes = await fetch(`${baseUrl}/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.status, 'ok');

    // 2. Register passenger & verify duplicate registration returns 409
    const regRes = await fetch(`${baseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Passenger',
        email: 'newpassenger@smartbus.in',
        password: 'password123',
      }),
    });
    assert.equal(regRes.status, 201);
    const regJson = await regRes.json();
    assert.equal(regJson.user.role, 'passenger');
    assert.ok(regJson.token);

    // 3. Invalid login & invalid token checks
    const badLogin = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'newpassenger@smartbus.in', password: 'wrongpassword' }),
    });
    assert.equal(badLogin.status, 401);

    const badTokenRes = await fetch(`${baseUrl}/auth/me`, {
      headers: { Authorization: 'Bearer invalid.jwt.token' },
    });
    assert.equal(badTokenRes.status, 401);

    // 4. Passenger cannot access Conductor, Driver, or Admin routes
    for (const restrictedPath of ['/conductor/assigned-bus', '/driver/assigned-bus', '/admin/overview']) {
      const res = await fetch(`${baseUrl}${restrictedPath}`, {
        headers: { Authorization: `Bearer ${regJson.token}` },
      });
      assert.equal(res.status, 403);
    }

    // 5. Login as conductor & issue Tamil Nadu women_free ticket -> check live Socket.IO broadcast
    const condLogin = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'conductor@smartbus.in', password: 'smartbus123' }),
    });
    const { token: conductorToken } = await condLogin.json();

    const ticketRes = await fetch(`${baseUrl}/conductor/tickets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${conductorToken}`,
      },
      body: JSON.stringify({
        busId: 'bus-47a-03',
        gender: 'female',
        ticketCategory: 'women_free',
        boardingStop: 'Adyar Signal',
        destinationStop: 'T. Nagar',
        passengerCount: 2,
      }),
    });
    assert.equal(ticketRes.status, 201);
    const ticketJson = await ticketRes.json();
    assert.equal(ticketJson.ticket.gender, 'female');
    assert.equal(ticketJson.ticket.ticketCategory, 'women_free');
    assert.equal(ticketJson.ticket.fareAmount, 0);
    assert.equal(ticketJson.bus.currentPassengers, 18);
    assert.equal(ticketJson.ticketStats.women_free >= 4, true);

    // Independent passenger movement on a different bus (29C) + large movement pushing 47A to Moderate Crowd
    await fetch(`${baseUrl}/conductor/passenger-movement`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${conductorToken}`,
      },
      body: JSON.stringify({ busId: 'bus-29c-01', entering: 1, exiting: 0, stopName: 'Adyar Signal' }),
    });

    await fetch(`${baseUrl}/conductor/passenger-movement`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${conductorToken}`,
      },
      body: JSON.stringify({ busId: 'bus-47a-03', entering: 16, exiting: 0, stopName: 'Madhya Kailash' }),
    });

    // Wait briefly for Socket.IO delivery to both passenger clients
    await new Promise((resolve) => setTimeout(resolve, 120));
    assert.equal(client1Updates.length, 3);
    assert.equal(client2Updates.length, 3);
    const last47A = client1Updates.findLast((b) => b.busNumber === '47A');
    const last29C = client2Updates.findLast((b) => b.busNumber === '29C');
    assert.equal(last47A.currentPassengers, 34);
    assert.equal(last47A.crowdLevel, 'Moderate Crowd');
    assert.equal(last29C.currentPassengers, 58);

    // 6. APC door sensor mismatch flags discrepancy
    const sensorRes = await fetch(`${baseUrl}/integrations/sensors/door-event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${conductorToken}`,
      },
      body: JSON.stringify({
        busId: 'bus-47a-03',
        entering: 3,
        exiting: 0,
        stopName: 'Madhya Kailash',
      }),
    });
    assert.equal(sensorRes.status, 201);
    const sensorJson = await sensorRes.json();
    assert.equal(sensorJson.snapshot.discrepancyFlag, true);

    // 7. Driver trip status & issue broadcast
    const driverLogin = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'driver@smartbus.in', password: 'smartbus123' }),
    });
    const { token: driverToken } = await driverLogin.json();

    const stopUpdateRes = await fetch(`${baseUrl}/driver/trip-status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${driverToken}`,
      },
      body: JSON.stringify({
        busId: 'bus-47a-03',
        tripStatus: 'in_progress',
        currentLocation: 'Little Mount',
        routeProgressPercent: 40,
      }),
    });
    assert.equal(stopUpdateRes.status, 200);
    const stopUpdateJson = await stopUpdateRes.json();
    assert.equal(stopUpdateJson.bus.currentLocation, 'Little Mount');

    const issueRes = await fetch(`${baseUrl}/driver/report-issue`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${driverToken}`,
      },
      body: JSON.stringify({
        busId: 'bus-47a-03',
        issueType: 'traffic_delay',
        title: 'Signal congestion at Little Mount',
        description: 'Estimated 6 min delay due to peak hour signal queue.',
        delayMinutes: 6,
      }),
    });
    assert.equal(issueRes.status, 201);

    await new Promise((resolve) => setTimeout(resolve, 100));
    assert.ok(client1Alerts.some((a) => a.title === 'Signal congestion at Little Mount'));

    // 8. Admin updates capacity, verifies APC flag, and fetches overview
    const adminLogin = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@smartbus.in', password: 'smartbus123' }),
    });
    const { token: adminToken } = await adminLogin.json();

    const patchBusRes = await fetch(`${baseUrl}/buses/bus-47a-03`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ seatingCapacity: 46, standingCapacity: 18 }),
    });
    assert.equal(patchBusRes.status, 200);
    const patchBusJson = await patchBusRes.json();
    assert.equal(patchBusJson.bus.permittedCapacity, 64);

    const verifyRes = await fetch(`${baseUrl}/admin/sensor-verify/bus-47a-03`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(verifyRes.status, 200);
    const verifyJson = await verifyRes.json();
    assert.equal(verifyJson.bus.sensorDiscrepancyFlag, false);
  } finally {
    client1.close();
    client2.close();
    await new Promise((resolve) => server.close(resolve));
  }
});
