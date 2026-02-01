import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { jwtDecode } from "jwt-decode";
import {
  Squares2X2Icon,
  FilmIcon,
  VideoCameraIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  ArrowRightOnRectangleIcon,
  UserIcon,
  ShieldCheckIcon
} from "@heroicons/react/24/outline";
import { Axios } from "../config/axios";

interface DecodedToken {
  role: string;
  name?: string;
  exp?: number;
}

export const CinemaLayout = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [userName, setUserName] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const getUser = async () => {
    try {
      const response = await Axios.get("/auth/user", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      return response.data;
    } catch (error: any) {
      console.log("Error fetching user:", error.message);
      throw error;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const decoded = jwtDecode<DecodedToken>(token);
        setIsAdmin(decoded.role === "admin");
        const fetchUserData = async () => {
          try {
            const userData = await getUser();
            setUserName(userData.name);
          } catch (err) {
            handleLogout();
          }
        };
        fetchUserData();
        if (decoded.exp && decoded.exp * 1000 < Date.now()) handleLogout();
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
    <div className="h-screen w-screen bg-[#020202] text-white font-sans overflow-hidden flex flex-col p-5 gap-5 relative">
      {/* Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-red-600/10 blur-[120px] rounded-full opacity-60" />
      </div>

      {/* TOP NAVBAR (Այստեղ են Sidebar-ի նախկին մեծ էլեմենտները) */}
      <header className="h-24 min-h-[96px] bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[40px] flex items-center justify-between px-10 shadow-xl z-50">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="group cursor-pointer"
          >
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none">
              CINEMA<span className="text-red-600">TIC</span>
            </h1>
          </motion.div>

          {/* Navigation - Մեծ չափսերով, ինչպես խնդրել էիր */}
          <nav className="flex items-center gap-2">
            {/* Համոզվիր, որ սա համընկնում է routes-ի index-ի հետ */}
            <TopNavLink
              to="/"
              icon={<Squares2X2Icon className="w-6 h-6" />}
              label="Home"
              active={location.pathname === "/"}
            />
            <TopNavLink
              to="/movies" // Սա պետք է լինի նույնը, ինչ routes-ում path-ն է
              icon={<FilmIcon className="w-6 h-6" />}
              label="Discover"
              active={location.pathname === "/movies"}
            />
            {isAdmin && (
              <>
                <div className="w-[1px] h-8 bg-white/10 mx-2" />
                <TopNavLink
                  to="/admin"
                  icon={<ShieldCheckIcon className="w-6 h-6" />}
                  label="Admin"
                  active={location.pathname === "/admin"}
                />
                
              </>
            )}
          </nav>
        </div>

        {/* Search and Profile Section */}
        <div className="flex items-center gap-8">
          <div className="relative w-80 group hidden lg:block">
            <MagnifyingGlassIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Explore Cinema..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-14 pr-6 text-xs focus:outline-none focus:border-red-600/30 transition-all"
            />
          </div>

          <div className="flex items-center gap-6 border-l border-white/10 pl-8">
            <div className="flex flex-col text-right">
              <span className="text-[10px] font-black text-red-600 uppercase tracking-[3px] leading-none mb-1">
                {isAdmin ? "Admin" : "User"}
              </span>
              <span className="text-sm font-bold tracking-tight uppercase">
                {userName}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-600/10 hover:text-red-500 transition-all group"
            >
              <ArrowRightOnRectangleIcon className="w-6 h-6 text-gray-400 group-hover:text-red-500" />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN VIEWPORT (Այստեղ կհայտնվի Home.tsx-ի կոնտենտը) */}
      <main className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 overflow-y-auto no-scrollbar">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

// Top Navigation Link Component (Original Sidebar Sizes)
const TopNavLink = ({ to, icon, label, active = false }: any) => (
  <Link to={to}>
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300
      ${
        active
          ? "bg-red-600 text-white shadow-[0_10px_25px_-5px_rgba(220,38,38,0.4)]"
          : "text-gray-500 hover:text-white hover:bg-white/5"
      }`}
    >
      <span>{icon}</span>
      <span className="font-black text-[11px] uppercase tracking-[2px]">
        {label}
      </span>
    </motion.div>
  </Link>
);
