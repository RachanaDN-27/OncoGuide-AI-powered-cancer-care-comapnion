
'use client';

import { useState, useEffect, useCallback } from 'react';

// This is a mock of the useDoc hook for demo mode.
// It uses localStorage to simulate persistence.

// Removing the MOCK_PROFILE_DATA as we will now rely on real-time data or empty defaults.
// const MOCK_PROFILE_DATA = {
//     name: 'Jane Doe',
//     age: 55,
//     disease: 'Stage II Breast Cancer',
//     symptoms: 'Fatigue and occasional hot flashes.',
//     prescription: 'Letrozole, Calcium + Vit D',
//     expectations: 'Looking for help managing side effects and connecting with others.',
// };

export function useDoc<T = any>(ref: { id: string } | null) {
  const storageKey = ref ? `demo-doc-${ref.id}` : null;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      if (storageKey) {
        try {
          const storedData = localStorage.getItem(storageKey);
          if (storedData) {
            setData(JSON.parse(storedData));
          } else {
            // If no data is stored, we start with null, letting the profile page
            // populate initial values from the real user object.
            setData(null);
          }
        } catch (e) {
          console.error("Failed to parse from localStorage", e);
          setData(null);
        }
      } else {
        setData(null);
      }
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [storageKey]);

  const setDoc = useCallback(async (newData: T) => {
    if (storageKey) {
      try {
        const dataToStore = { ...data, ...newData };
        localStorage.setItem(storageKey, JSON.stringify(dataToStore));
        setData(dataToStore);
      } catch (e) {
        console.error("Failed to save to localStorage", e);
        setError(e as Error);
        throw e;
      }
    }
  }, [storageKey, data]);


  return { data, loading, error, setDoc };
}
