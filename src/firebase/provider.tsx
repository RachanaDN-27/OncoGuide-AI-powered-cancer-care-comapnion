
'use client';

import { createContext, useContext, ReactNode, useState, useCallback, useEffect } from 'react';
import type { User } from './auth/use-user';


interface FirebaseContextType {
  app: any;
  auth: any;
  firestore: any;
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updateUserProfile: (profile: Partial<User>) => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

// This is a global cache for the user object.
// NOTE: This is a simple client-side cache for the demo. In a real app,
// you might use a more robust state management library or rely on
// Firebase's real-time updates.
let globalUser: User | null = null;
const listeners = new Set<(user: User | null) => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener(globalUser);
  }
}

export function FirebaseProvider({
  children,
  app,
  auth,
  firestore,
}: {
  children: ReactNode;
  app: any;
  auth: any;
  firestore: any;
}) {
  const [user, setUser] = useState<User | null>(globalUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Component-specific listener
    const onUserChange = (newUser: User | null) => {
      setUser(newUser);
    };
    listeners.add(onUserChange);
    
    // Initial load from localStorage
    if (globalUser === null) {
      try {
        const session = localStorage.getItem('demo-session');
        if (session) {
          globalUser = JSON.parse(session);
          notifyListeners();
        }
      } catch (e) {
        console.error("Failed to parse session from localStorage", e);
        localStorage.removeItem('demo-session');
      }
    }
    setLoading(false);


    return () => {
      listeners.delete(onUserChange);
    };
  }, []);

  const handleUser = (newUser: User | null) => {
    if (newUser) {
      const userData: User = {
        uid: newUser.uid,
        email: newUser.email,
        displayName: newUser.displayName,
        photoURL: newUser.photoURL,
      };
      localStorage.setItem('demo-session', JSON.stringify(userData));
      globalUser = userData;
    } else {
      // Clear all demo data on logout
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('demo-')) {
          localStorage.removeItem(key);
        }
      });
      globalUser = null;
    }
    notifyListeners();
    setLoading(false);
  }

  const updateUserProfile = useCallback(async (profile: Partial<User>) => {
    if (globalUser) {
      const updatedUser = { ...globalUser, ...profile };
      handleUser(updatedUser);
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setLoading(true);
    const mockGoogleUser = {
        uid: `google-user-${Date.now()}`,
        displayName: "Rachna",
        email: "rachna@example.com",
        photoURL: null,
    };
    await new Promise(resolve => setTimeout(resolve, 500));
    handleUser(mockGoogleUser);
  }, []);

  const signOut = useCallback(async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    handleUser(null);
  }, []);

  const value: FirebaseContextType = {
    app,
    auth,
    firestore,
    user,
    loading,
    signInWithGoogle,
    signOut,
    updateUserProfile
  }

  return (
    <FirebaseContext.Provider value={value}>
      {children}
    </FirebaseContext.Provider>
  );
}

export const useFirebase = () => {
    const context = useContext(FirebaseContext);
    if (context === undefined) {
        throw new Error('useFirebase must be used within a FirebaseProvider');
    }
    return context;
};

export const useFirebaseApp = () => {
    const context = useContext(FirebaseContext);
    if (context === undefined) {
        throw new Error('useFirebaseApp must be used within a FirebaseProvider');
    }
    return context.app;
};

export const useAuth = () => {
    const context = useContext(FirebaseContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within a FirebaseProvider');
    }
    return {
        user: context.user,
        loading: context.loading,
        signInWithGoogle: context.signInWithGoogle,
        signOut: context.signOut,
        updateUserProfile: context.updateUserProfile,
    }
};

export const useFirestore = () => {
     const context = useContext(FirebaseContext);
    if (context === undefined) {
        throw new Error('useFirestore must be used within a FirebaseProvider');
    }
    return context.firestore;
};
