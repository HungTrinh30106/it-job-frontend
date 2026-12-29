"use client";

import { createContext, useContext, ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";

const SavedJobsAuthContext = createContext<{ isUser: boolean }>({ isUser: false });

export function SavedJobsAuth({ children }: { children: ReactNode }) {
  const { isLogin, infoUser } = useAuth();
  return (
    <SavedJobsAuthContext.Provider value={{ isUser: isLogin && Boolean(infoUser) }}>
      {children}
    </SavedJobsAuthContext.Provider>
  );
}

export const useSavedJobsAuth = () => useContext(SavedJobsAuthContext);
