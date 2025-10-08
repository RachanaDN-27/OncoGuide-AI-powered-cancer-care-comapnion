
'use client';

import React, { ReactNode } from 'react';
import { FirebaseProvider } from './provider';

// In demo mode, we don't need to initialize a real Firebase app.
// We'll pass null values to the provider, which will then use our mock hooks.
export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  return (
    <FirebaseProvider app={null} auth={null} firestore={null}>
      {children}
    </FirebaseProvider>
  );
}
