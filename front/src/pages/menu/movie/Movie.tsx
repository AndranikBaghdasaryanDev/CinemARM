import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Axios } from "../../../config/axios";
import type { IMovie } from "../../../types/type";
import { motion } from "framer-motion";
import { Ticket, Play } from "lucide-react";

export const Movie = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<IMovie | null>(null);
  const [loading, setLoading] = useState(true);

  const API_URL = "http://localhost:7777";

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const res = await Axios.get(`/movie/${id}`);
        const data = res.data.data || res.data;
        setMovie(data);
      } catch (err) {
        console.error("Error fetching movie info:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchMovieDetails();
  }, [id]);

  if (loading)
    return (
      <div className="bg-[#020202] h-screen text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          <p className="font-black uppercase tracking-[5px] text-xs">Loading...</p>
        </div>
      </div>
    );

  if (!movie)
    return (
      <div className="bg-[#020202] h-screen text-white flex items-center justify-center">
        <h1 className="text-2xl font-black uppercase italic">Movie Not Found</h1>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#020202] text-white relative overflow-hidden">
      {/* --- BACKGROUND BACKDROP --- */}
      <div className="absolute inset-0 z-0">
        <img
          src={
            movie.posterUrl.startsWith("http")
              ? movie.posterUrl
              : `${API_URL}${movie.posterUrl}`
          }
          className="w-full h-full object-cover opacity-20 blur-[100px] scale-110"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020202]/80 to-[#020202]" />
      </div>

      <div className="relative z-10 p-6 md:p-16">
        {/* --- BACK BUTTON --- */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="group mb-12 flex items-center gap-3 text-white/50 hover:text-red-600 transition-colors duration-300 font-bold uppercase tracking-[3px] text-xs"
        >
          <span className="group-hover:-translate-x-2 transition-transform duration-300">
            ←
          </span>
          Go Back
        </motion.button>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* --- POSTER SECTION --- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[400px] shrink-0 group relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-purple-600 rounded-[40px] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <img
              src={
                movie.posterUrl.startsWith("http")
                  ? movie.posterUrl
                  : `${API_URL}${movie.posterUrl}`
              }
              alt={movie.title}
              className="relative w-full rounded-[35px] shadow-2xl border border-white/10 object-cover z-10"
            />
          </motion.div>

          {/* --- DETAILS SECTION --- */}
          <div className="flex flex-col flex-1 pt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-red-600 font-black uppercase tracking-[5px] mb-4 text-sm">
                Featured Movie
              </p>
              <h1 className="text-6xl md:text-8xl font-black italic uppercase leading-[0.9] mb-8 tracking-tighter">
                {movie.title.split(" ").map((word, i) => (
                  <span
                    key={i}
                    className={
                      i % 2 === 0 ? "text-white" : "text-red-600 inline-block"
                    }
                  >
                    {word}&nbsp;
                  </span>
                ))}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 mb-10"
            >
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-xl">★</span>
                <span className="font-black text-2xl">{movie.rating}</span>
                <span className="text-white/30 text-sm mt-1">/ 10</span>
              </div>
              <div className="h-6 w-[1px] bg-white/10" />
              <span className="px-5 py-1.5 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest text-white/80">
                {movie.genre}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-white/60 leading-relaxed max-w-3xl font-medium italic mb-12 border-l-4 border-red-600 pl-6"
            >
              "{movie.description}"
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-5"
            >
              {/* PLAY TRAILER BUTTON */}
              <button className="group bg-red-600 hover:bg-red-700 text-white font-black uppercase py-5 px-10 rounded-2xl transition-all duration-300 flex items-center justify-center gap-4 shadow-[0_10px_40px_rgba(220,38,38,0.3)] active:scale-95">
                <Play className="fill-white w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="tracking-[3px] text-sm">Play Trailer</span>
              </button>

              {/* BUY TICKET BUTTON */}
              <button className="group bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white font-black uppercase py-5 px-10 rounded-2xl transition-all duration-300 flex items-center justify-center gap-4 shadow-xl active:scale-95">
                <Ticket className="text-red-600 w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                <span className="tracking-[3px] text-sm">Buy Ticket</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};