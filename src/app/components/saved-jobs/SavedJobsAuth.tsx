"use client";

import { createContext, useContext, ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";

const SiteAuthContext = createContext<{ isUser: boolean; isCompany: boolean }>({ isUser: false, isCompany: false });

export function SavedJobsAuth({ children }: { children: ReactNode }) {
  const { isLogin, infoUser, infoCompany } = useAuth();
  return (
    <SiteAuthContext.Provider value={{ isUser: isLogin && Boolean(infoUser), isCompany: isLogin && Boolean(infoCompany) }}>
      {children}
    </SiteAuthContext.Provider>
  );
}

export const useSiteAuth = () => useContext(SiteAuthContext);
export const useSavedJobsAuth = useSiteAuth;
