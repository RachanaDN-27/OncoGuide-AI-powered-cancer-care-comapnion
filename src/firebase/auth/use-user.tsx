
'use client';

import { useEffect, useState, useContext } from 'react';
import { useAuth } from '../provider';

export type User = {
    uid: string;
    displayName: string | null;
    email: string | null;
    photoURL: string | null;
};


export function useUser() {
  // useAuth now provides the user directly, so we just consume it.
  const { user, loading } = useAuth();
  const [error, setError] = useState<Error | null>(null);

  return { user, loading, error };
}

    