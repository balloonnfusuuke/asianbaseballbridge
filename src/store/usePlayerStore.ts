import { create } from 'zustand';
import { collection, getDocs, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Player } from '@/types/player';
import { MOCK_PLAYERS } from '@/data/mockPlayers';

interface PlayerStore {
  players: Player[];
  loading: boolean;
  error: string | null;
  fetchPlayers: () => Promise<void>;
  addPlayer: (player: Omit<Player, 'id'>) => Promise<void>;
  updatePlayer: (id: string, data: Partial<Player>) => Promise<void>;
  deletePlayer: (id: string) => Promise<void>;
  seedMockData: () => Promise<void>;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  players: [],
  loading: false,
  error: null,

  fetchPlayers: async () => {
    if (!db) {
      set({ players: MOCK_PLAYERS, loading: false });
      return;
    }
    set({ loading: true, error: null });
    try {
      const querySnapshot = await getDocs(collection(db, 'players'));
      const playersData: Player[] = [];
      querySnapshot.forEach((doc) => {
        playersData.push({ id: doc.id, ...doc.data() } as Player);
      });
      
      if (playersData.length === 0) {
        // If database is empty, we'll let seedMockData handle it
        set({ players: [], loading: false });
      } else {
        set({ players: playersData, loading: false });
      }
    } catch (error: any) {
      console.error("Error fetching players:", error);
      // Fallback to mock data on error (e.g., missing permissions)
      set({ players: MOCK_PLAYERS, error: error.message, loading: false });
    }
  },

  addPlayer: async (playerData) => {
    if (!db) {
      const newPlayer = { ...playerData, id: `temp-${Date.now()}` } as Player;
      set((state) => ({ players: [...state.players, newPlayer] }));
      return;
    }
    try {
      const newPlayerRef = doc(collection(db, 'players'));
      const newPlayer = { ...playerData, id: newPlayerRef.id };
      await setDoc(newPlayerRef, newPlayer);
      set((state) => ({ players: [...state.players, newPlayer as Player] }));
    } catch (error: any) {
      console.error("Error adding player:", error);
      throw error;
    }
  },

  updatePlayer: async (id, data) => {
    if (!db) {
      set((state) => ({
        players: state.players.map((p) => (p.id === id ? { ...p, ...data } : p)),
      }));
      return;
    }
    try {
      const playerRef = doc(db, 'players', id);
      await updateDoc(playerRef, data);
      set((state) => ({
        players: state.players.map((p) => (p.id === id ? { ...p, ...data } : p)),
      }));
    } catch (error: any) {
      console.error("Error updating player:", error);
      throw error;
    }
  },

  deletePlayer: async (id) => {
    if (!db) {
      set((state) => ({
        players: state.players.filter((p) => p.id !== id),
      }));
      return;
    }
    try {
      await deleteDoc(doc(db, 'players', id));
      set((state) => ({
        players: state.players.filter((p) => p.id !== id),
      }));
    } catch (error: any) {
      console.error("Error deleting player:", error);
      throw error;
    }
  },

  seedMockData: async () => {
    if (!db) {
      set({ players: MOCK_PLAYERS });
      return;
    }
    set({ loading: true });
    try {
      for (const player of MOCK_PLAYERS) {
        const playerRef = doc(db, 'players', player.id);
        await setDoc(playerRef, player);
      }
      await get().fetchPlayers();
    } catch (error: any) {
      console.error("Error seeding mock data:", error);
      // Fallback to mock data on error
      set({ players: MOCK_PLAYERS, error: error.message, loading: false });
    }
  }
}));
