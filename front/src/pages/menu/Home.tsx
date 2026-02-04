import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Axios } from "../../config/axios";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const [movies, setMovies] = useState<any[]>([]);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [imgIndex, setImgIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const API_URL = "http://localhost:7777";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moviesRes, imagesRes] = await Promise.all([
          Axios.get("/movie"),
          Axios.get("/movie/uploads-list"),
        ]);

        const movieData = moviesRes.data.data || moviesRes.data;
        if (Array.isArray(movieData)) setMovies(movieData);

        if (Array.isArray(imagesRes.data)) {
          setGalleryImages(imagesRes.data);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (galleryImages.length > 0) {
      const interval = setInterval(() => {
        setImgIndex((prev) => (prev + 1) % galleryImages.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [galleryImages.length]);

  const getFullImageUrl = (path: string) => {
    if (!path) return "";
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return path.startsWith("http") ? path : `${API_URL}${cleanPath}`;
  };

  if (loading)
    return (
      /* Loading Screen - Midnight Blue ֆոնով */
      <div className="h-screen w-full flex items-center justify-center bg-zinc-50 dark:bg-[var(--background)]">
        <div className="text-zinc-900 dark:text-white font-black italic animate-pulse uppercase tracking-[10px]">
          Cinematic<span className="text-red-600">...</span>
        </div>
      </div>
    );

  return (
    /* Հիմնական կոնտեյներ - Midnight Blue ֆոնով */
    <div className="h-full w-full flex flex-col gap-10 overflow-y-auto no-scrollbar pb-20 px-2 transition-colors duration-700 bg-white dark:bg-[var(--background)]">
      
      {/* --- HERO SECTION (BANNER) --- */}
      <section className="h-[600px] min-h-[500px] relative rounded-[45px] overflow-hidden border border-zinc-200 dark:border-white/5 bg-zinc-100 dark:bg-blue-950/20 shadow-2xl shrink-0">
        <AnimatePresence mode="wait">
          {galleryImages.length > 0 ? (
            <motion.img
              key={galleryImages[imgIndex]}
              src={`${API_URL}/uploads/not/${galleryImages[imgIndex]}`}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  `${API_URL}/uploads/${galleryImages[imgIndex]}`;
              }}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-zinc-300 dark:text-white/5 uppercase font-black italic tracking-widest text-4xl">
              No Banner
            </div>
          )}
        </AnimatePresence>

        {/* Gradient-ը Midnight Blue-ին համապատասխան */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent dark:from-[var(--background)] dark:via-transparent dark:to-transparent z-10 transition-colors duration-700" />

        <div className="absolute inset-0 p-16 flex flex-col justify-end z-20">
          <AnimatePresence mode="wait">
            {galleryImages.length > 0 && (
              <motion.div
                key={imgIndex}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col"
              >
                <motion.h1 className="text-4xl md:text-5xl font-black italic tracking-[-1px] uppercase leading-none drop-shadow-2xl flex flex-wrap">
                  {galleryImages[imgIndex]
                    .split(".")
                    .shift()
                    ?.replace(/[-_]/g, " ")
                    .split("")
                    .map((char, index, arr) => (
                      <motion.span
                        key={index}
                        variants={{
                          hidden: { opacity: 0, y: 30 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { delay: index * 0.03 },
                          },
                        }}
                        className={
                          index < arr.length / 2
                            ? "text-zinc-900 dark:text-white"
                            : "text-red-600"
                        }
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    ))}
                </motion.h1>

                <div className="flex gap-2 mt-8 items-center">
                  {galleryImages.map((_, i) => (
                    <motion.div
                      key={i}
                      onClick={() => setImgIndex(i)}
                      animate={{
                        width: i === imgIndex ? 30 : 8,
                        backgroundColor:
                          i === imgIndex ? "#dc2626" : "rgba(150,150,150,0.3)",
                      }}
                      className="h-2 rounded-full cursor-pointer transition-colors duration-300"
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* --- INFINITE MARQUEE TEXT SECTION --- */}
      <div className="py-8 bg-zinc-100 dark:bg-blue-950/20 border-y border-zinc-200 dark:border-white/5 overflow-hidden flex whitespace-nowrap transition-colors duration-700">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
          className="flex items-center gap-10 pr-10"
        >
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-20">
              <span className="text-4xl md:text-6xl font-black uppercase italic text-zinc-300 dark:text-white transition-colors">
                Cinema<span className="text-red-600">TIC</span>
              </span>
              <span className="text-4xl md:text-6xl font-black uppercase italic text-zinc-300 dark:text-white">
                •
              </span>
              <span className="text-4xl md:text-6xl font-black uppercase italic text-zinc-300 dark:text-white">
                New <span className="text-red-600">Releases</span>
              </span>
              <span className="text-4xl md:text-6xl font-black uppercase italic text-zinc-300 dark:text-white">
                •
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* --- TRENDING SECTION --- */}
      <section className="px-4">
        <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-10 text-zinc-900 dark:text-white flex items-center gap-4 transition-colors">
          <span className="w-10 h-[2px] bg-red-600 inline-block"></span>
          Trending <span className="text-red-600">Now</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8 text-zinc-900 dark:text-white">
          {movies.map((movie) => (
            <motion.div
              key={movie._id}
              whileHover={{ y: -12, scale: 1.02 }}
              className="group"
            >
              <div className="aspect-[2/3] bg-zinc-100 dark:bg-blue-900/10 rounded-[30px] border border-zinc-200 dark:border-white/5 overflow-hidden relative shadow-2xl transition-all">
                <button
                  onClick={() => navigate(`/movie/${movie._id}`)}
                  className="w-full h-full p-0 border-none bg-transparent cursor-pointer outline-none block relative overflow-hidden"
                >
                  <img
                    src={getFullImageUrl(movie.posterUrl)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt={movie.title}
                  />
                  {/* Overlay shadow Midnight Blue-ին համահունչ */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-6 text-left">
                    <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mb-1">
                      {movie.genre || "Featured"}
                    </p>
                    <h3 className="text-white text-[14px] font-bold uppercase leading-tight truncate">
                      {movie.title}
                    </h3>
                  </div>
                </button>
              </div>
              <h3
                onClick={() => navigate(`/movie/${movie._id}`)}
                className="mt-4 text-center text-sm font-bold text-zinc-500 dark:text-zinc-400 group-hover:text-red-600 transition-all cursor-pointer uppercase truncate px-2"
              >
                {movie.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};