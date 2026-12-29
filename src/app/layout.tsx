import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "./components/header/Header";
import { Footer } from "./components/footer/Footer";
import { Toaster } from "sonner";
import { SavedJobsAuth } from "./components/saved-jobs/SavedJobsAuth";

export const metadata: Metadata = {
  title: "24Jobs | Việc làm IT",
  description: "Khám phá việc làm IT và kết nối với nhà tuyển dụng trên 24Jobs.",
};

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
