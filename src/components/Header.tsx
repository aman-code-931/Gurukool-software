
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutside);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  }, []);

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-[#475569] bg-[#334155] shadow-xl">

        <div className="h-[72px] px-4 md:px-8 flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* MENU BUTTON */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="w-11 h-11 rounded-xl border border-[#526277] bg-[#3B4A61] hover:bg-[#46576F] transition duration-300 flex items-center justify-center"
            >
              <Menu
                size={22}
                className="text-[#E2E8F0]"
              />
            </button>

            {/* LOGO */}
            <div className="cursor-pointer select-none">

              <h1 className="inline-block text-[34px] leading-none font-black tracking-tight bg-gradient-to-r from-[#FFFFFF] via-[#BFDBFE] to-[#38BDF8] bg-clip-text text-transparent">
                Gurukool
              </h1>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center">

            {/* PROFILE */}
            <div className="relative" ref={profileRef}>

              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 rounded-2xl border border-[#526277] bg-[#3B4A61] hover:bg-[#46576F] px-3 py-2 transition duration-300"
              >

                {/* AVATAR */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] border border-[#60A5FA] flex items-center justify-center shadow-md">

                  <span className="text-[#F8FAFC] font-bold text-sm">
                    A
                  </span>
                </div>

                {/* USER INFO */}
                <div className="hidden md:block text-left">

                  <p className="text-sm font-semibold bg-gradient-to-r from-[#F8FAFC] via-[#BFDBFE] to-[#38BDF8] bg-clip-text text-transparent">
                    Aman
                  </p>

                  <p className="text-xs text-[#CBD5E1]">
                    Administrator
                  </p>
                </div>
              </button>

              {/* DROPDOWN */}
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-64 rounded-3xl overflow-hidden border border-[#475569] bg-[#1E293B] shadow-2xl">

                  {/* TOP LINE */}
                  <div className="h-[3px] bg-gradient-to-r from-[#38BDF8] via-[#BFDBFE] to-[#38BDF8]" />

                  {/* USER */}
                  <div className="p-5 border-b border-[#475569]">

                    <div className="flex items-center gap-3">

                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] border border-[#60A5FA] flex items-center justify-center">

                        <span className="text-[#F8FAFC] font-bold text-lg">
                          A
                        </span>
                      </div>

                      <div>

                        <h3 className="font-semibold bg-gradient-to-r from-[#F8FAFC] via-[#BFDBFE] to-[#38BDF8] bg-clip-text text-transparent">
                          Aman Rohilla
                        </h3>

                        <p className="text-sm text-[#CBD5E1]">
                          aman@example.com
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* MENU */}
                  <div className="p-2">

                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-[#334155] transition duration-300 text-left text-[#E2E8F0]">

                      <User
                        size={18}
                        className="text-[#38BDF8]"
                      />

                      Profile
                    </button>
                  </div>

                  {/* LOGOUT */}
                  <div className="border-t border-[#475569] p-2">

                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-red-500/10 text-red-400 transition duration-300 text-left">

                      <LogOut size={18} />

                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 h-screen w-[280px] bg-[#334155] border-r border-[#475569] z-50 transform transition-transform duration-300 shadow-2xl ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* SIDEBAR HEADER */}
        <div className="flex items-center justify-between p-5 border-b border-[#475569]">

          <div className="w-full text-center">

            <h2 className="text-[34px] font-black bg-gradient-to-r from-[#F8FAFC] via-[#BFDBFE] to-[#38BDF8] bg-clip-text text-transparent">
              Gurukool
            </h2>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute right-5 w-10 h-10 rounded-xl hover:bg-[#46576F] text-[#E2E8F0] transition duration-300 flex items-center justify-center"
          >
            <X size={22} />
          </button>
        </div>

       {/* SIDEBAR MENU */}
<div className="p-4 space-y-2">

  {/* ADD CONTRACT */}
  <Link
    href="/"
    className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl font-semibold transition duration-300 text-left ${
      pathname === "/"
        ? "bg-[#46576F] text-[#F8FAFC] shadow-lg"
        : "text-[#CBD5E1] hover:bg-[#46576F] hover:text-[#F8FAFC]"
    }`}
  >
    <LayoutDashboard
      size={20}
      className="text-[#38BDF8]"
    />

    Add Contract
  </Link>

  {/* VIEW CONTRACT */}
  <Link
    href="/view-contract"
    className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl font-semibold transition duration-300 text-left ${
      pathname === "/view-contract"
        ? "bg-[#46576F] text-[#F8FAFC] shadow-lg"
        : "text-[#CBD5E1] hover:bg-[#46576F] hover:text-[#F8FAFC]"
    }`}
  >
    <LayoutDashboard
      size={20}
      className="text-[#38BDF8]"
    />

    View Contract
  </Link>
</div>
      </aside>
    </>
  );
}