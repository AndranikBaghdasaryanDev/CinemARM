import { useEffect, useState } from "react";
import { Axios } from "../../config/axios";
import type { IMovie } from "../../types/type";
import { Trash2, Film, AlertCircle, Plus, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MovieList = () => {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const API_URL = "http://localhost:7777";

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await Axios.get("/movie");
        const data = res.data.data || res.data;
        if (Array.isArray(data)) setMovies(data);
      } catch (err) {
        console.error("Failed to fetch movies", err);
      }
    };
    fetchMovies();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to remove this title?")) return;
    setLoading(true);
    try {
      const res = await Axios.delete(`/movie/${id}`);
      if (res.data.success || res.status === 200) {
        setMovies((prev) => prev.filter((m) => m._id !== id));
      }
    } catch (err) {
      alert("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  const filteredMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-transparent p-4 md:p-10 font-sans text-zinc-900 dark:text-white transition-colors duration-700">
      <div className="max-w-6xl mx-auto">
        {/* --- HEADER SECTION --- */}
        <div className="relative mb-12 p-8 rounded-[40px] overflow-hidden border border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-white/[0.02] backdrop-blur-md shadow-sm dark:shadow-none transition-all">
          <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 text-zinc-900 dark:text-white">
            <Film size={120} />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter flex items-center gap-4 text-zinc-900 dark:text-white">
                Catalog <span className="text-red-600">Control</span>
              </h2>
              <p className="text-zinc-500 mt-2 font-medium uppercase tracking-[2px] text-xs">
                Manage your digital cinematic library
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search titles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-6 focus:outline-none focus:border-red-600/50 transition-all w-full md:w-64 text-sm text-zinc-900 dark:text-white shadow-inner dark:shadow-none"
                />
              </div>
              <div className="hidden md:block h-10 w-[1px] bg-zinc-200 dark:bg-white/10" />
              <div className="text-right">
                <span className="block text-2xl font-black text-red-600">
                  {movies.length}
                </span>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 uppercase font-bold tracking-widest">
                  Total Assets
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* --- LIST SECTION --- */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredMovies.length > 0 ? (
              filteredMovies.map((movie, index) => (
                <motion.div
                  key={movie._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative flex flex-col md:flex-row md:items-center justify-between bg-zinc-50 dark:bg-zinc-900/40 hover:bg-zinc-100 dark:hover:bg-zinc-900/80 p-5 rounded-[28px] border border-zinc-200 dark:border-white/5 hover:border-red-600/30 transition-all duration-500 backdrop-blur-sm shadow-sm dark:shadow-none"
                >
                  <div className="flex items-center gap-6">
                    {/* Poster with Glow */}
                    <div className="relative shrink-0">
                      <div className="absolute -inset-2 bg-red-600 rounded-xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity" />
                      <img
                        src={`${API_URL}${movie.posterUrl}`}
                        alt={movie.title}
                        className="relative w-16 h-22 object-cover rounded-xl border border-zinc-300 dark:border-white/10 shadow-xl"
                        onError={(e) =>
                          (e.currentTarget.src =
                            "https://via.placeholder.com/150?text=No+Image")
                        }
                      />
                    </div>

                    <div className="flex flex-col">
                      <h3 className="text-xl font-black uppercase italic text-zinc-800 dark:text-white group-hover:text-red-600 transition-colors">
                        {movie.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] font-black px-2 py-0.5 bg-red-600 rounded text-white uppercase tracking-tighter">
                          {movie.genre || "Action"}
                        </span>
                        <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                          <AlertCircle size={10} /> Rating: {movie.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 mt-6 md:mt-0">
                    <button
                      onClick={() => handleDelete(movie._id)}
                      disabled={loading}
                      className="flex items-center gap-2 bg-red-600/10 hover:bg-red-600 text-red-600 hover:text-white px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-[2px] transition-all duration-300 active:scale-95 disabled:opacity-50 border border-red-600/20 shadow-sm"
                    >
                      <Trash2 size={14} />
                      {loading ? "Deleting..." : "Remove Asset"}
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-24 bg-zinc-50 dark:bg-white/[0.02] border-2 border-dashed border-zinc-200 dark:border-white/5 rounded-[40px]"
              >
                <div className="p-6 bg-zinc-100 dark:bg-white/5 rounded-full mb-6 text-zinc-300 dark:text-zinc-700">
                  <AlertCircle size={40} />
                </div>
                <p className="text-zinc-400 dark:text-zinc-500 text-lg font-bold uppercase tracking-widest">
                  No records found
                </p>
                <button className="mt-6 flex items-center gap-2 text-red-600 font-bold uppercase text-xs hover:underline">
                  <Plus size={16} /> Add your first movie
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default MovieList;
