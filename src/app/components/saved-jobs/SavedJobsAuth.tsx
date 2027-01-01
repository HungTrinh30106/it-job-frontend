// Chia sẻ trạng thái đăng nhập cho nút lưu việc

"use client";

import { createContext, useContext, ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";

const SavedJobsAuthContext = createContext<{ isUser: boolean; userId: string | null }>({ isUser: false, userId: null });

// Cung cấp trạng thái ứng viên cho các nút lưu việc
export function SavedJobsAuth({ children }: { children: ReactNode }) {
  const { isLogin, infoUser } = useAuth();
  return (
    <SavedJobsAuthContext.Provider value={{ isUser: isLogin && Boolean(infoUser), userId: isLogin ? infoUser?.id ?? null : null }}>
      {children}
    </SavedJobsAuthContext.Provider>
  );
}

// Đọc trạng thái ứng viên từ context
export const useSavedJobsAuth = () => useContext(SavedJobsAuthContext);
