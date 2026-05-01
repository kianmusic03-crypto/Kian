import { create } from 'zustand';
import type { User } from '@supabase/supabase-js';

export interface UserProfile {
  id: string;
  email: string;
  name?: string;
  age?: number;
  country?: string;
  currency: string;
  monthlyIncome?: number;
  incomeSource?: string;
  goal?: string;
  language: string;
  isPremium: boolean;
}

interface AppStore {
  user: User | null;
  profile: UserProfile | null;
  isOnboarded: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  setIsOnboarded: (v: boolean) => void;
  setLoading: (v: boolean) => void;
  reset: () => void;
}

export const useStore = create<AppStore>((set) => ({
  user: null,
  profile: null,
  isOnboarded: false,
  isLoading: true,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setIsOnboarded: (isOnboarded) => set({ isOnboarded }),
  setLoading: (isLoading) => set({ isLoading }),
  reset: () => set({ user: null, profile: null, isOnboarded: false, isLoading: false }),
}));
