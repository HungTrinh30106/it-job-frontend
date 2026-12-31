// Bố cục chung của ứng dụng

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "./components/header/Header";
import { Footer } from "./components/footer/Footer";
import { Toaster } from "sonner";
import { SavedJobsAuth } from "./components/saved-jobs/SavedJobsAuth";

export const metadata: Metadata = {
  title: "Project-6",
  description: "Website tuyển dụng IT",
};

// Bọc các trang bằng bố cục và thành phần dùng chung
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <SavedJobsAuth>
        <Header />
        {children}
        <Footer />
        </SavedJobsAuth>

        <Toaster richColors closeButton position="top-right" />
      </body>
    </html>
  );
}
