import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { jwtDecode } from "jwt-decode";
import {
  Squares2X2Icon,
  FilmIcon,
  ArrowRightOnRectangleIcon,
  ShieldCheckIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";
import { Axios } from "../config/axios";
import { Search } from "./menu/movie/Search";

export const CinemaLayout = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [userName, setUserName] = useState("");
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") !== "light",
  );

  const location = useLocation();
  const navigate = useNavigate();

  // Theme effect - Կառավարում է .dark class-ը և localStorage-ը
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const decoded = jwtDecode<any>(token);
        setIsAdmin(decoded.role === "admin");
        Axios.get("/auth/user")
          .then((res) => setUserName(res.data.name))
          .catch(() => handleLogout());
      } catch (error) {
        handleLogout();
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    /* ՈՒՇԱԴՐՈՒԹՅՈՒՆ: dark:bg-[var(--background)]-ը թույլ է տալիս, 
       որ ֆոնը դառնա քո CSS-ում գրված Midnight Blue-ն:
    */
    <div className="h-screen w-screen transition-colors duration-700 bg-zinc-50 dark:bg-[var(--background)] text-zinc-900 dark:text-white font-sans overflow-hidden flex flex-col p-5 gap-5 relative">
      {/* Background Glow - Ավելացնում է խորություն */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-40 dark:opacity-100">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-600/5 dark:bg-red-600/5 blur-[120px] rounded-full" />
      </div>

      {/* TOP NAVBAR */}
      <header className="h-24 min-h-[96px] bg-white/70 dark:bg-white/[0.02] backdrop-blur-3xl border border-zinc-200 dark:border-white/5 rounded-[40px] flex items-center justify-between px-10 shadow-xl z-50">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none text-zinc-900 dark:text-white">
            CINEMA<span className="text-red-600">TIC</span>
          </h1>

          {/* Navigation */}
          <nav className="flex items-center gap-2">
            <TopNavLink
              to="/"
              icon={<Squares2X2Icon className="w-6 h-6" />}
              label="Home"
              active={location.pathname === "/"}
            />
            <TopNavLink
              to="/movies"
              icon={<FilmIcon className="w-6 h-6" />}
              label="Discover"
              active={location.pathname === "/movies"}
            />
            {isAdmin && (
              <TopNavLink
                to="/admin"
                icon={<ShieldCheckIcon className="w-6 h-6" />}
                label="Admin"
                active={location.pathname.startsWith("/admin")}
              />
            )}
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-3 rounded-2xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 hover:border-red-600/50 transition-all relative w-12 h-12 flex items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                >
                  <SunIcon className="w-6 h-6 text-yellow-500" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                >
                  <MoonIcon className="w-6 h-6 text-indigo-600" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <Search />

          <div className="flex items-center gap-5 border-l border-zinc-200 dark:border-white/10 pl-6">
            <div className="flex flex-col text-right">
              <span className="text-[9px] font-black text-red-600 uppercase tracking-[2px] mb-1">
                {isAdmin ? "Admin" : "User"}
              </span>
              <span className="text-sm font-bold tracking-tight uppercase opacity-80">
                {userName || "Guest"}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all group shadow-sm"
            >
              <ArrowRightOnRectangleIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN VIEWPORT */}
      <main className="flex-1 relative overflow-hidden bg-white/50 dark:bg-white/[0.01] rounded-[40px] border border-zinc-200 dark:border-white/5 shadow-inner">
        <div className="absolute inset-0 overflow-y-auto no-scrollbar p-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const TopNavLink = ({ to, icon, label, active = false }: any) => (
  <Link to={to}>
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300
      ${
        active
          ? "bg-red-600 text-white shadow-[0_10px_25px_-5px_rgba(220,38,38,0.4)]"
          : "text-zinc-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5"
      }`}
    >
      <span>{icon}</span>
      <span className="font-black text-[11px] uppercase tracking-[2px]">
        {label}
      </span>
    </motion.div>
  </Link>
);
