
// In demo mode, we export mock providers and hooks.

export { FirebaseClientProvider } from './client-provider';
export { FirebaseProvider, useFirebase, useFirebaseApp, useAuth, useFirestore } from './provider';
export { useUser } from './auth/use-user';
export { useCollection } from './firestore/use-collection';
export { useDoc } from './firestore/use-doc';

// The initializeFirebase function is not used in demo mode.
export function initializeFirebase() {
  console.log("DEMO MODE: Firebase not initialized.");
  return { app: null, auth: null, firestore: null };
}
