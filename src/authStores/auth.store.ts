import { create, type StateCreator } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type AuthState = {
  accessToken: string | null;
  expiresIn: number | null;
  isAuthenticated: boolean;

  setAuth: (token: string, expiresIn: number, isAuthenticated: boolean) => void;
  logout: () => void;
};

const authStateCreator: StateCreator<AuthState> = (set, get) => ({
  accessToken: null,
  expiresIn: null,
  isAuthenticated: false,

  setAuth: (token, expiresIn, isAuthenticated) => {
    console.log("Current token:", get().accessToken);
    set({ accessToken: token, expiresIn, isAuthenticated });
  },

  logout: () => set({ accessToken: null, expiresIn: null, isAuthenticated: false }),
});

export const useAuth = create<AuthState>()(
  persist(authStateCreator, {
    name: "auth-persist",
    storage: createJSONStorage(() => localStorage),
  })
);
