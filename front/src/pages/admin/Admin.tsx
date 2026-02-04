import { motion } from "framer-motion";
import { Link, Outlet, useLocation } from "react-router-dom";
import { PlusCircleIcon, QueueListIcon } from "@heroicons/react/24/outline";

export const Admin = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col gap-6 p-6 transition-colors duration-700 bg-white dark:bg-transparent">
      {/* Ադմինի ներքին մենյուն */}
      <div className="flex items-center justify-between bg-zinc-50 dark:bg-white/[0.03] p-4 rounded-[30px] border border-zinc-200 dark:border-white/5 shadow-sm dark:shadow-none transition-all duration-700">
        <div className="flex gap-4">
          <AdminTab
            to="/admin/add-movie"
            label="Add Movie"
            icon={<PlusCircleIcon className="w-5 h-5" />}
            active={
              location.pathname === "/admin/add-movie" ||
              location.pathname === "/admin"
            }
          />
          <AdminTab
            to="/admin/list"
            label="Movies List"
            icon={<QueueListIcon className="w-5 h-5" />}
            active={location.pathname === "/admin/list"}
          />
        </div>

        {/* Admin Mode Badge */}
        <div className="text-[10px] font-black uppercase tracking-tighter px-4 py-2 bg-red-600 text-white rounded-full italic shadow-lg shadow-red-600/20">
          Admin Mode
        </div>
      </div>

      {/* Էջի բովանդակությունը (Outlet) */}
      <div className="min-h-[400px]">
        <Outlet />
      </div>
    </div>
  );
};

const AdminTab = ({ to, label, icon, active }: any) => (
  <Link to={to}>
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all duration-300 ${
        active
          ? "bg-red-600 text-white shadow-md shadow-red-600/20"
          : "hover:bg-zinc-200 dark:hover:bg-white/5 text-zinc-500 dark:text-gray-400"
      }`}
    >
      {icon}
      <span className="text-xs font-bold uppercase tracking-widest">
        {label}
      </span>
    </motion.div>
  </Link>
);
