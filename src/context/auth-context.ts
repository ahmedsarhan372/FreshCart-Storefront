import { createContext } from "react";
import type { User } from "../types/store";
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  signOut: () => void;
}
export const AuthContext = createContext<AuthState>({
  user: null,
  isLoading: true,
  setUser: () => undefined,
  signOut: () => undefined,
});
