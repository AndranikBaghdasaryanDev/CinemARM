import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { jwtDecode } from "jwt-decode";
import {
  Squares2X2Icon,
  FilmIcon,
  VideoCameraIcon,
  PlusIcon,
  TicketIcon,
  SparklesIcon,
  MagnifyingGlassIcon,
  ArrowRightOnRectangleIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import logo from "../assets/logo.png";

interface DecodedToken {
  role: string;
  name?: string;
  exp?: number;
}

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2050",
  "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070",
  "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=2070",
];

export const CinemaLayout = () => {
  const [imgIndex, setImgIndex] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userName, setUserName] = useState("CineUser");

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(
      () => setImgIndex((prev) => (prev + 1) % 3),
      8000,
    );

    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const decoded = jwtDecode<DecodedToken>(token);
        setIsAdmin(decoded.role === "admin");
        setUserName(decoded.name || "CineUser");
        if (decoded.exp && decoded.exp * 1000 < Date.now()) handleLogout();
      } catch (error) {
        handleLogout();
      }
    }
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="h-screen w-screen bg-[#020202] text-white font-sans overflow-hidden flex p-5 gap-5 relative">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-red-600/10 blur-[120px] rounded-full opacity-60" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full opacity-40" />
      </div>

      {/* SIDEBAR */}
      <aside className="w-20 lg:w-72 bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[40px] flex flex-col z-50 shadow-2xl overflow-hidden">
        {/* CUSTOM LOGO AREA */}
        {/* CUSTOM LOGO AREA */}
        {/* --- PREMIUM LOGO SECTION --- */}
        <div className="p-10 flex justify-center lg:justify-start">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-4 group cursor-pointer"
          >
            {/* Լոգոյի Շրջանակ (Container) */}
           

            {/* Տեքստային մասը */}
            <div className="hidden lg:block">
              <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none group-hover:text-red-600 transition-colors duration-300">
                CINEMA
                <span className="text-red-600 group-hover:text-white transition-colors duration-300">
                  TIC
                </span>
              </h1>
              <div className="h-[2px] w-0 bg-red-600 group-hover:w-full transition-all duration-500 mt-1" />
            </div>
          </motion.div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarLink
            to="/cinema"
            icon={<Squares2X2Icon className="w-6 h-6" />}
            label="Home"
            active={location.pathname === "/cinema"}
          />
          <SidebarLink
            to="/cinema/movies"
            icon={<FilmIcon className="w-6 h-6" />}
            label="Discover"
            active={location.pathname === "/cinema/movies"}
          />

          {isAdmin && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="pt-6"
            >
              <p className="hidden lg:block text-[9px] font-black text-gray-500 uppercase tracking-[4px] px-6 mb-4">
                Management
              </p>
              <div className="space-y-2">
                <SidebarLink
                  to="/cinema/admin/halls"
                  icon={<VideoCameraIcon className="w-6 h-6" />}
                  label="Halls"
                />
                <SidebarLink
                  to="/cinema/admin/add-movie"
                  icon={<PlusIcon className="w-6 h-6" />}
                  label="Add Content"
                />
              </div>
            </motion.div>
          )}
        </nav>

        {/* LOGOUT */}
        <div className="p-6 mt-auto">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center lg:justify-start gap-4 px-6 py-4 rounded-2xl text-gray-500 hover:bg-red-600/10 hover:text-red-500 transition-all duration-300 group border border-transparent hover:border-red-600/20"
          >
            <ArrowRightOnRectangleIcon className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            <span className="hidden lg:block font-black text-[11px] uppercase tracking-[2px]">
              Log Out
            </span>
          </button>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <main className="flex-1 flex flex-col gap-5 overflow-hidden">
        {/* HEADER */}
        <header className="h-24 bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[35px] flex items-center justify-between px-12 shadow-xl">
          <div className="relative w-80 group">
            <MagnifyingGlassIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-red-600 transition-colors" />
            <input
              type="text"
              placeholder="Explore Cinema..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-14 pr-6 text-xs focus:outline-none focus:border-red-600/30 transition-all"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-[10px] font-black text-red-600 uppercase tracking-[3px] leading-none mb-1">
                {isAdmin ? "System Admin" : "Pro Member"}
              </span>
              <span className="text-sm font-bold tracking-tight uppercase">
                {userName}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center shadow-lg hover:border-red-600/50 transition-all cursor-pointer overflow-hidden group">
              <UserIcon className="w-6 h-6 text-gray-400 group-hover:text-red-600 transition-colors" />
            </div>
          </div>
        </header>

        {/* CONTENT AREA */}
        <div className="flex-1 flex flex-col gap-5 overflow-hidden">
          {/* HERO BANNER */}
          <div className="h-[52%] relative rounded-[45px] overflow-hidden border border-white/5 bg-black shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={HERO_IMAGES[imgIndex]}
                src={HERO_IMAGES[imgIndex]}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 0.5, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent z-10" />
            <div className="absolute inset-0 p-16 flex flex-col justify-end z-20">
              <h1 className="text-7xl font-black italic tracking-tighter uppercase leading-[0.8] mb-6">
                CinemaTic
                <br />
                <span className="text-red-600">Universe</span>
              </h1>
              <button className="w-fit border border-white/20 backdrop-blur-md text-white text-[11px] font-black px-10 py-4 rounded-2xl hover:bg-white hover:text-black transition-all tracking-[2px] shadow-xl uppercase">
                Explore Premium
              </button>
            </div>
          </div>

          {/* INFINITE MARQUEE */}
          <div className="h-16 flex items-center bg-white/[0.01] border-y border-white/5 overflow-hidden">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex gap-32 text-[11px] font-black uppercase tracking-[15px] text-white/10 whitespace-nowrap"
            >
              {[...Array(12)].map((_, i) => (
                <span key={i} className="flex items-center gap-6">
                  <SparklesIcon className="w-5 h-5 text-red-600/40" /> CinemaTic
                </span>
              ))}
            </motion.div>
          </div>

          {/* DYNAMIC VIEWPORT (Outlet) */}
          <div className="flex-1 relative overflow-hidden bg-white/[0.01] rounded-[35px] border border-white/5 shadow-inner">
            <div className="absolute inset-0 overflow-y-auto no-scrollbar p-8">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const SidebarLink = ({ to, icon, label, active = false }: any) => (
  <Link to={to} className="block group">
    <motion.div
      whileHover={{ x: 5 }}
      className={`flex flex-col lg:flex-row items-center gap-4 px-6 py-5 rounded-[22px] transition-all duration-300 relative
      ${active ? "bg-red-600 text-white shadow-[0_15px_35px_rgba(220,38,38,0.35)]" : "text-gray-500 hover:text-white hover:bg-white/5"}`}
    >
      <span
        className={`${active ? "scale-110" : "group-hover:text-red-500"} transition-all`}
      >
        {icon}
      </span>
      <span className="hidden lg:block font-black text-[11px] uppercase tracking-[3px]">
        {label}
      </span>
      {active && (
        <motion.div
          layoutId="navGlow"
          className="absolute -left-1 w-1.5 h-8 bg-white rounded-full blur-[1px]"
        />
      )}
    </motion.div>
  </Link>
);
