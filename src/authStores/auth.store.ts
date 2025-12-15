import { create } from "zustand";

type AuthState = {
  accessToken: string | null;
  expiresIn: number | null;
  isAuthenticated: boolean;

  setAuth: (
    token: string,
    expiresIn: number,
    isAuthenticated: boolean
  ) => void;

  logout: () => void;
};

export const useAuth = create<AuthState>((set) => ({
  accessToken: null,
  expiresIn: null,
  isAuthenticated: false,


  setAuth: (token, expiresIn, isAuthenticated) =>
    set({
      accessToken: token,
      expiresIn,
      isAuthenticated,
    }),

  logout: () =>
    set({
      accessToken: null,
      expiresIn: null,
      isAuthenticated: false,
    }),
}));
