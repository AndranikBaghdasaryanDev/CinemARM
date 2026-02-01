import { motion } from "framer-motion";
import { Link, Outlet, useLocation } from "react-router-dom";
import { PlusCircleIcon, QueueListIcon } from "@heroicons/react/24/outline";

export const Admin = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Միայն ադմինի ներքին մենյուն */}
      <div className="flex items-center justify-between bg-white/[0.03] p-4 rounded-[30px] border border-white/5">
        <div className="flex gap-4">
          <AdminTab 
            to="/admin/add-movie" 
            label="Add Movie" 
            icon={<PlusCircleIcon className="w-5 h-5" />} 
            active={location.pathname === "/admin/add-movie"} 
          />
          <AdminTab 
            to="/admin/list" 
            label="Movies List" 
            icon={<QueueListIcon className="w-5 h-5" />} 
            active={location.pathname === "/admin/list"} 
          />
        </div>
        <div className="text-[10px] font-black uppercase tracking-tighter px-4 py-2 bg-red-600 rounded-full italic">
          Admin Mode
        </div>
      </div>

      {/* Այստեղ կբացվի կոնկրետ էջը */}
      <div className="min-h-[400px]">
        <Outlet />
      </div>
    </div>
  );
};

const AdminTab = ({ to, label, icon, active }: any) => (
  <Link to={to}>
    <div className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all ${
      active ? "bg-red-600 text-white" : "hover:bg-white/5 text-gray-400"
    }`}>
      {icon}
      <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
    </div>
  </Link>
);