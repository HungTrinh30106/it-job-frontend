"use client";

import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { useAuth } from "@/hooks/useAuth";
import { BrandLogo } from "../brand/BrandLogo";
import { HeaderMenu } from "./HeaderMenu";
import { HeaderAccount } from "./HeaderAccount";

export const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const { isLogin, infoUser, infoCompany } = useAuth();

  return (
    <header className="relative z-30 border-b border-[#dce4e5] bg-white">
      <div className="contain flex min-h-[72px] items-center justify-between gap-4">
        <BrandLogo />
        <div className="hidden lg:block">
          <HeaderMenu isCompany={Boolean(infoCompany)} />
        </div>
        <div className="flex items-center gap-3">
          <HeaderAccount isLogin={isLogin} infoUser={infoUser} infoCompany={infoCompany} />
          <button type="button" aria-label={openMenu ? "Đóng menu" : "Mở menu"}
            aria-expanded={openMenu} aria-controls="mobile-navigation"
            onClick={() => setOpenMenu(!openMenu)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#dce4e5] text-lg text-[#172b35] lg:hidden">
            {openMenu ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>
      <div id="mobile-navigation" className={`${openMenu ? "block" : "hidden"} border-t border-[#dce4e5] bg-white lg:hidden`}>
        <div className="contain py-3">
          <HeaderMenu isCompany={Boolean(infoCompany)} showRegister={!isLogin} onNavigate={() => setOpenMenu(false)} />
        </div>
      </div>
    </header>
  );
};
