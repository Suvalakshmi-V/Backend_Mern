import { useContext } from 'react';
import BusContext from '../Context/BusContextObject';

export const useBusData = () => {
  const ctx = useContext(BusContext);
  if (!ctx) {
    throw new Error('useBusData must be used inside BusProvider');
  }
  return ctx;
};
