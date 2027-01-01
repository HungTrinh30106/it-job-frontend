// Đọc trạng thái đăng nhập của tài khoản

import type { UserInfo, CompanyInfo } from "@/types/api";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Đọc phiên đăng nhập và thông tin tài khoản theo đường dẫn
export const useAuth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [infoUser, setInfoUser] = useState<UserInfo | null>(null);
  const [infoCompany, setInfoCompany] = useState<CompanyInfo | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Kiểm tra phiên đăng nhập bằng cookie khi đường dẫn thay đổi.
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/check`, {
      credentials: "include", // Giữ và gửi được cookie
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code == "error") {
          setIsLogin(false);
        }
        if (data.code == "success") {
          setIsLogin(true);
          if (data.infoUser) {
            setInfoUser(data.infoUser);
            setInfoCompany(null); // Nếu là user thì xóa thông tin công ty
          }
          if (data.infoCompany) {
            setInfoCompany(data.infoCompany);
            setInfoUser(null); // Nếu là công ty thì xóa thông tin user
          }
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, [pathname]);

  return {
    isLogin: isLogin,
    infoUser: infoUser,
    infoCompany: infoCompany,
  };
};
