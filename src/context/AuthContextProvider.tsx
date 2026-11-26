import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "./auth-context";
import type { User } from "../types/store";
import { verifyToken } from "../api/auth.api";

function readCachedUser(): User | null {
  if (!localStorage.getItem("freshcart_token")) return null;
  try {
    const raw = localStorage.getItem("freshcart_user");
    if (!raw) {
      localStorage.removeItem("freshcart_token");
      return null;
    }
    return JSON.parse(raw) as User;
  } catch {
    localStorage.removeItem("freshcart_token");
    localStorage.removeItem("freshcart_user");
    return null;
  }
}

export default function AuthContextProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [user, setUserState] = useState<User | null>(readCachedUser);
  const [isLoading, setLoading] = useState(() => Boolean(localStorage.getItem("freshcart_token")));
  const clearPrivateData = useCallback(() => {
    queryClient.removeQueries({ queryKey: ["cart"] });
    queryClient.removeQueries({ queryKey: ["wishlist"] });
    queryClient.removeQueries({ queryKey: ["orders"] });
  }, [queryClient]);
  const setUser = useCallback((value: User | null) => {
    setUserState(value);
    if (value) localStorage.setItem("freshcart_user", JSON.stringify(value));
    else localStorage.removeItem("freshcart_user");
  }, []);
  const signOut = useCallback(() => {
    localStorage.removeItem("freshcart_token");
    localStorage.removeItem("freshcart_user");
    setUserState(null);
    clearPrivateData();
  }, [clearPrivateData]);
  useEffect(() => {
    const expired = () => {
      setUserState(null);
      clearPrivateData();
    };
    window.addEventListener("freshcart:session-expired", expired);
    const sessionToken = localStorage.getItem("freshcart_token");
    if (sessionToken) {
      void verifyToken()
        .then(({ data }) => {
          if (localStorage.getItem("freshcart_token") !== sessionToken) return;
          const verifiedUser = data?.user || data?.decoded || data?.data?.user;
          if (verifiedUser?._id) setUserState(verifiedUser as User);
        })
        .catch(() => {
          if (localStorage.getItem("freshcart_token") === sessionToken) {
            localStorage.removeItem("freshcart_token");
            localStorage.removeItem("freshcart_user");
            setUserState(null);
          }
        })
        .finally(() => setLoading(false));
    }
    return () => window.removeEventListener("freshcart:session-expired", expired);
  }, [clearPrivateData]);
  return (
    <AuthContext.Provider value={{ user, isLoading, setUser, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
