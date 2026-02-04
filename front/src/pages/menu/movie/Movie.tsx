import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Axios } from "../../../config/axios";
import type { IMovie } from "../../../types/type";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Star, ChevronLeft, ArrowRight, X } from "lucide-react";

export const Movie = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<IMovie | null>(null);
  const [loading, setLoading] = useState(true);

  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerUrl, setTrailerUrl] = useState<string | null>(null);

  const API_URL = "http://localhost:7777";

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const res = await Axios.get(`/movie/${id}`);
        const data = res.data.data || res.data;
        setMovie(data);
      } catch (err) {
        console.error("Error fetching movie:", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchMovieDetails();
  }, [id]);

  const handlePlayTrailer = async () => {
    try {
      const res = await Axios.get(`/movie/${id}/trailer`);
      const videoPath = res.data.data.videoUrl;

      if (videoPath) {
        const fullUrl = `${API_URL}/uploads/${videoPath}`;
        setTrailerUrl(fullUrl);
        setShowTrailer(true);
      }
    } catch (error) {
      console.error("Trailer error:", error);
      alert("Թրեյլերը չհաջողվեց բեռնել");
    }
  };

  const getImageUrl = (path: string) =>
    path?.startsWith("http") ? path : `${API_URL}${path}`;

  if (loading)
    return (
      <div className="bg-white dark:bg-[var(--background)] h-screen flex items-center justify-center transition-colors duration-700">
        <div className="w-12 h-[1px] bg-red-600 animate-pulse w-24 shadow-[0_0_15px_#dc2626]" />
      </div>
    );

  if (!movie) return null;

  return (
    <div className="h-screen min-h-screen w-full bg-white dark:bg-[var(--background)] text-zinc-900 dark:text-white relative overflow-hidden font-sans select-none flex flex-col items-center justify-center transition-colors duration-700">
      {/* --- TRAILER MODAL --- */}
      <AnimatePresence>
        {showTrailer && trailerUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 backdrop-blur-3xl bg-white/90 dark:bg-[#020617]/90"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-6xl aspect-video bg-zinc-100 dark:bg-[#030712] rounded-[30px] overflow-hidden border border-zinc-200 dark:border-white/10 shadow-[0_0_100px_rgba(220,38,38,0.2)]"
            >
              <button
                onClick={() => setShowTrailer(false)}
                className="absolute top-6 right-6 z-50 p-3 bg-black/10 dark:bg-white/5 hover:bg-red-600 rounded-full transition-all group"
              >
                <X
                  size={24}
                  className="group-hover:rotate-90 transition-transform duration-300 dark:text-white text-zinc-900"
                />
              </button>
              <video
                src={trailerUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- BACKGROUND --- */}
      <div className="absolute inset-0 z-0 bg-white dark:bg-[var(--background)] transition-colors duration-700">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          src={getImageUrl(movie.posterUrl)}
          className="w-full h-full object-cover opacity-60 dark:opacity-40 transition-opacity duration-700"
          alt="movie-backdrop"
        />
        {/* Շտկված գրադիենտներ Midnight Blue-ի համար */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-[#020617] dark:via-[#020617]/60 dark:to-transparent z-10 transition-colors duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent dark:from-[#020617] dark:via-transparent dark:to-transparent z-10 transition-colors duration-700" />
      </div>

      {/* --- NAVIGATION --- */}
      <div className="absolute top-0 w-full p-10 z-30 flex justify-between items-center">
        <button
          onClick={() => navigate(-1)}
          className="group flex items-center gap-3 text-zinc-800 dark:text-white/40 hover:text-red-600 dark:hover:text-white transition-all uppercase tracking-[4px] text-[10px] font-black"
        >
          <ChevronLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Cinema
        </button>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-20 h-full w-full flex flex-col justify-center px-8 md:px-24">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-red-600 font-black uppercase tracking-[5px] text-[11px] bg-red-600/10 px-3 py-1 rounded">
                {movie.genre}
              </span>
              <div className="h-4 w-[1px] bg-zinc-300 dark:bg-white/20" />
              <div className="flex items-center gap-2 font-black text-sm text-yellow-500">
                <Star size={15} fill="currentColor" />
                <span className="tracking-tighter text-zinc-900 dark:text-white">
                  {movie.rating}
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-10 text-zinc-900 dark:text-white drop-shadow-sm dark:drop-shadow-2xl transition-colors duration-700">
              {movie.title}
            </h1>

            <p className="text-zinc-700 dark:text-white/60 text-base md:text-lg max-w-xl leading-relaxed mb-12 font-medium italic border-l-4 border-red-600 pl-8 transition-colors">
              {movie.description}
            </p>

            <div className="flex flex-wrap gap-5">
              <motion.button
                onClick={handlePlayTrailer}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-red-600 hover:bg-[#030712] dark:hover:bg-white dark:hover:text-black px-12 py-6 rounded-full font-black uppercase tracking-widest text-[11px] text-white transition-all duration-500 flex items-center gap-4 shadow-[0_20px_50px_rgba(220,38,38,0.4)]"
              >
                <div className="bg-white/20 p-2 rounded-full transition-colors">
                  <Play size={16} fill="currentColor" />
                </div>
                Play Trailer
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-zinc-100 dark:bg-blue-900/10 backdrop-blur-2xl border border-zinc-200 dark:border-white/10 hover:border-red-600 px-12 py-6 rounded-full font-black uppercase tracking-widest text-[11px] text-zinc-900 dark:text-white transition-all duration-500 flex items-center gap-3 shadow-lg dark:shadow-none"
              >
                Reserve Seat
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform text-red-600"
                />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
