
'use client';

import { useState, useEffect } from 'react';

// This is a mock of the useCollection hook for demo mode.
// It does not interact with a real database.

export function useCollection<T = any>(query: any | null) {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    // In demo mode, we just return an empty array after a short delay.
    const timer = setTimeout(() => {
        if(query) {
            setData([]);
        } else {
            setData(null);
        }
        setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return { data, loading, error };
}
