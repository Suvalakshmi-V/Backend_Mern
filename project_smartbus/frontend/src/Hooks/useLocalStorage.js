import { useState, useEffect } from 'react';

/**
 * Persists state in browser localStorage with safe JSON parsing fallback.
 */
export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};
