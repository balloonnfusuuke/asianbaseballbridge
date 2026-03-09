import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Player } from '@/types/player';
import { MOCK_PLAYERS } from '@/data/mockPlayers';
import { auth, db } from '@/lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  User as FirebaseUser 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export type UserRole = 'team' | 'player' | null;

interface User {
  id: string;
  name: string;
  email?: string;
  role: UserRole;
  playerData?: Player; // If role is player
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role: UserRole, playerId?: string) => void; // Legacy mock login
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Handle Firebase Auth State Changes
  useEffect(() => {
    if (!auth || !db) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Fetch user role from Firestore
          // Check if db is initialized before using it (though the check above should cover it)
          if (db) {
            const userDocRef = doc(db, 'users', firebaseUser.uid);
            const userDoc = await getDoc(userDocRef);
            
            if (userDoc.exists()) {
              const userData = userDoc.data();
              const role = userData.role as UserRole;
              
              // If player, try to find linked player data or use mock
              let playerData: Player | undefined;
              if (role === 'player') {
                // For demo purposes, if they have a linkedPlayerId, use that mock data
                // In a real app, this would come from Firestore
                if (userData.linkedPlayerId) {
                  playerData = MOCK_PLAYERS.find(p => p.id === userData.linkedPlayerId);
                }
              }

              setUser({
                id: firebaseUser.uid,
                name: userData.name || firebaseUser.email?.split('@')[0] || 'User',
                email: firebaseUser.email || '',
                role: role,
                playerData: playerData
              });
            } else {
              // Fallback if no firestore doc (shouldn't happen in normal flow)
              setUser({
                id: firebaseUser.uid,
                name: firebaseUser.email?.split('@')[0] || 'User',
                email: firebaseUser.email || '',
                role: 'team' // Default to team if unknown
              });
            }
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        // Only clear user if we are NOT in a mock session
        // This allows the "Demo Login" to persist even if Firebase isn't configured
        // However, for this implementation, we'll let the mock login override this state manually
        if (!user?.id.startsWith('mock-') && !user?.id.startsWith('P')) {
           setUser(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = (role: UserRole, playerId?: string) => {
    // Mock Login Implementation
    if (role === 'team') {
      setUser({
        id: 'mock-staff-001',
        name: 'John Doe (Demo)',
        role: 'team'
      });
    } else if (role === 'player' && playerId) {
      const player = MOCK_PLAYERS.find(p => p.id === playerId);
      if (player) {
        setUser({
          id: player.id,
          name: player.name,
          role: 'player',
          playerData: player
        });
      }
    }
  };

  const logout = async () => {
    setUser(null);
    try {
      if (auth) {
        await signOut(auth);
      }
    } catch (error) {
      console.error("Firebase sign out error", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
