import { useReducer, useEffect, useCallback } from 'react';
import BusContext from './BusContextObject';
import { apiRequest } from '../Services/apiClient';
import { getSocket, disconnectSocket } from '../Services/socketService';
import { SAMPLE_BUSES, SAMPLE_STOPS, SAMPLE_ALERTS } from '../Services/sampleBusData';

const initialState = {
  buses: SAMPLE_BUSES,
  stops: SAMPLE_STOPS,
  alerts: SAMPLE_ALERTS,
  loading: false,
  serverConnected: false,
  socketConnected: false,
  dbMode: 'local-sample',
  error: '',
};

const busReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, loading: true, error: '' };
    case 'LOAD_SUCCESS':
      return {
        ...state,
        loading: false,
        buses: action.payload.buses,
        stops: action.payload.stops,
        alerts: action.payload.alerts,
        serverConnected: true,
        dbMode: action.payload.dbMode || 'memory-sample',
      };
    case 'LOAD_OFFLINE_FALLBACK':
      return {
        ...state,
        loading: false,
        serverConnected: false,
        dbMode: 'local-sample',
      };
    case 'SOCKET_STATUS':
      return { ...state, socketConnected: action.payload };
    case 'UPSERT_BUS': {
      const exists = state.buses.some((b) => b.id === action.payload.id);
      const nextBuses = exists
        ? state.buses.map((b) => (b.id === action.payload.id ? action.payload : b))
        : [...state.buses, action.payload];
      return { ...state, buses: nextBuses };
    }
    case 'ADD_ALERT': {
      const alreadyExists = state.alerts.some((a) => a.id === action.payload.id);
      if (alreadyExists) return state;
      return { ...state, alerts: [action.payload, ...state.alerts] };
    }
    case 'REMOVE_ALERT':
      return {
        ...state,
        alerts: state.alerts.filter((a) => a.id !== action.payload),
      };
    default:
      return state;
  }
};

export const BusProvider = ({ children }) => {
  const [state, dispatch] = useReducer(busReducer, initialState);

  const refreshData = useCallback(async () => {
    dispatch({ type: 'LOAD_START' });
    try {
      const [healthRes, busesRes, stopsRes, alertsRes] = await Promise.all([
        apiRequest('/health'),
        apiRequest('/buses'),
        apiRequest('/buses/stops/all'),
        apiRequest('/buses/alerts/all'),
      ]);

      dispatch({
        type: 'LOAD_SUCCESS',
        payload: {
          buses: busesRes.buses || SAMPLE_BUSES,
          stops: stopsRes.stops || SAMPLE_STOPS,
          alerts: alertsRes.alerts || SAMPLE_ALERTS,
          dbMode: healthRes.dbMode || 'memory-sample',
        },
      });
    } catch {
      dispatch({ type: 'LOAD_OFFLINE_FALLBACK' });
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest('/health'),
      apiRequest('/buses'),
      apiRequest('/buses/stops/all'),
      apiRequest('/buses/alerts/all'),
    ])
      .then(([healthRes, busesRes, stopsRes, alertsRes]) => {
        if (!active) return;
        dispatch({
          type: 'LOAD_SUCCESS',
          payload: {
            buses: busesRes.buses || SAMPLE_BUSES,
            stops: stopsRes.stops || SAMPLE_STOPS,
            alerts: alertsRes.alerts || SAMPLE_ALERTS,
            dbMode: healthRes.dbMode || 'memory-sample',
          },
        });
      })
      .catch(() => {
        if (!active) return;
        dispatch({ type: 'LOAD_OFFLINE_FALLBACK' });
      });

    const socket = getSocket();
    const onConnect = () => dispatch({ type: 'SOCKET_STATUS', payload: true });
    const onDisconnect = () => dispatch({ type: 'SOCKET_STATUS', payload: false });
    const onConnectError = () => dispatch({ type: 'SOCKET_STATUS', payload: false });
    const onBusUpdated = (bus) => dispatch({ type: 'UPSERT_BUS', payload: bus });
    const onAlertCreated = (alert) => dispatch({ type: 'ADD_ALERT', payload: alert });
    const onAlertResolved = ({ id }) => dispatch({ type: 'REMOVE_ALERT', payload: id });

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onConnectError);
    socket.on('bus:updated', onBusUpdated);
    socket.on('alert:created', onAlertCreated);
    socket.on('alert:resolved', onAlertResolved);
    socket.connect();

    return () => {
      active = false;
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onConnectError);
      socket.off('bus:updated', onBusUpdated);
      socket.off('alert:created', onAlertCreated);
      socket.off('alert:resolved', onAlertResolved);
      disconnectSocket();
    };
  }, []);

  const dismissAlertLocally = useCallback((alertId) => {
    dispatch({ type: 'REMOVE_ALERT', payload: alertId });
  }, []);

  const upsertBusLocally = useCallback((bus) => {
    dispatch({ type: 'UPSERT_BUS', payload: bus });
  }, []);

  return (
    <BusContext.Provider
      value={{
        ...state,
        refreshData,
        dismissAlertLocally,
        upsertBusLocally,
      }}
    >
      {children}
    </BusContext.Provider>
  );
};
