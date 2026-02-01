import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Axios } from "../../config/axios";
import { 
  CloudArrowUpIcon, 
  FilmIcon, 
  StarIcon, 
  DocumentTextIcon, 
  TagIcon,
  SparklesIcon,
  CheckBadgeIcon
} from "@heroicons/react/24/outline";

export const AddMovie = () => {
  const [formData, setFormData] = useState({ title: "", description: "", genre: "", rating: "" });
  const [previews, setPreviews] = useState({ poster: "", banner: "" });
  const [files, setFiles] = useState<{ poster: File | null, banner: File | null }>({ poster: null, banner: null });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'poster' | 'banner') => {
    const file = e.target.files?.[0];
    if (file) {
      setFiles(prev => ({ ...prev, [type]: file }));
      setPreviews(prev => ({ ...prev, [type]: URL.createObjectURL(file) }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (files.poster) data.append("posterUrl", files.poster);
    if (files.banner) data.append("imageUrl", files.banner);

    try {
      await Axios.post('/movie/add-movie', data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Movie Masterpiece Published! 🎬");
    } catch (err) {
      alert("Something went wrong...");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-white font-sans selection:bg-red-600/30">
      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* --- DYNAMIC HEADER --- */}
        <div className="mb-20 text-center relative">
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-red-600/10 blur-[80px] rounded-full" 
          />
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-8xl font-black uppercase italic tracking-tighter"
          >
            Studio <span className="text-red-600 drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]">Vault</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-zinc-500 font-bold uppercase tracking-[10px] text-xs mt-4"
          >
            Forge a New Cinematic Legacy
          </motion.p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* --- LEFT: METADATA FORMS --- */}
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-7 space-y-12"
          >
            <div className="space-y-8">
              <SectionHeader title="Core Details" step="01" />
              
              <div className="grid gap-8">
                <FloatingInput 
                  label="Feature Title" 
                  placeholder="The Godfather" 
                  icon={<FilmIcon className="w-5 h-5 text-red-600" />}
                  onChange={(val: string) => setFormData({...formData, title: val})}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FloatingInput 
                    label="Primary Genre" 
                    placeholder="Crime, Drama" 
                    icon={<TagIcon className="w-5 h-5 text-red-600" />}
                    onChange={(val: string) => setFormData({...formData, genre: val})}
                  />
                  <FloatingInput 
                    label="Internal Rating" 
                    placeholder="9.8" 
                    type="number"
                    icon={<StarIcon className="w-5 h-5 text-red-600" />}
                    onChange={(val: string) => setFormData({...formData, rating: val})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <SectionHeader title="Narrative" step="02" />
              <div className="relative group">
                <textarea 
                  placeholder="Type the movie synopsis here..."
                  className="w-full bg-white/[0.02] border-2 border-white/5 rounded-[40px] p-8 h-60 outline-none focus:border-red-600/40 transition-all duration-500 text-lg leading-relaxed placeholder:text-zinc-700"
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
                <DocumentTextIcon className="absolute right-8 top-8 w-6 h-6 text-zinc-800 group-focus-within:text-red-600 transition-colors" />
              </div>
            </div>
          </motion.div>

          {/* --- RIGHT: ASSET PREVIEW --- */}
          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-5 space-y-12"
          >
            <div className="space-y-8">
              <SectionHeader title="Visual Identity" step="03" />
              
              <div className="space-y-8">
                <AssetUpload 
                  label="Vertical Key Art" 
                  aspect="aspect-[2/3]" 
                  preview={previews.poster}
                  onChange={(e: any) => handleFileChange(e, 'poster')}
                />
                <AssetUpload 
                  label="Cinematic Banner" 
                  aspect="aspect-video" 
                  preview={previews.banner}
                  onChange={(e: any) => handleFileChange(e, 'banner')}
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className="relative w-full overflow-hidden group rounded-[30px] p-[2px] bg-gradient-to-r from-red-600 to-red-900 shadow-[0_20px_50px_rgba(220,38,38,0.2)]"
            >
              <div className="bg-[#020202] group-hover:bg-transparent transition-all duration-500 py-6 rounded-[28px] flex items-center justify-center gap-4">
                <SparklesIcon className="w-6 h-6 text-red-600 group-hover:text-white" />
                <span className="font-black uppercase tracking-[6px] text-sm group-hover:text-white">
                  {isSubmitting ? "Syncing..." : "Finalize Release"}
                </span>
              </div>
            </motion.button>
          </motion.div>

        </form>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const SectionHeader = ({ title, step }: { title: string, step: string }) => (
  <div className="flex items-center gap-4">
    <span className="text-red-600 font-black italic text-2xl">{step}</span>
    <div className="h-[1px] w-8 bg-red-600" />
    <h3 className="text-sm font-black uppercase tracking-[4px] text-zinc-400">{title}</h3>
  </div>
);

const FloatingInput = ({ label, icon, placeholder, type = "text", onChange }: any) => (
  <div className="relative group">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600/0 to-red-600/0 group-focus-within:from-red-600/20 group-focus-within:to-red-600/0 rounded-3xl transition-all duration-500" />
    <div className="relative bg-black/40 border-2 border-white/5 rounded-3xl p-6 flex items-center gap-6 group-focus-within:border-red-600/40 transition-all">
      <div className="p-3 bg-white/5 rounded-2xl group-focus-within:bg-red-600/10 transition-colors">
        {icon}
      </div>
      <div className="flex flex-col flex-1">
        <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1">{label}</span>
        <input 
          type={type}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="bg-transparent outline-none text-lg font-bold placeholder:text-zinc-800 w-full"
        />
      </div>
    </div>
  </div>
);

const AssetUpload = ({ label, aspect, preview, onChange }: any) => (
  <div className={`relative ${aspect} rounded-[40px] overflow-hidden border-2 border-dashed border-white/10 hover:border-red-600/50 transition-all duration-700 group`}>
    <AnimatePresence>
      {preview ? (
        <motion.img 
          initial={{ opacity: 0, scale: 1.1 }} 
          animate={{ opacity: 1, scale: 1 }} 
          src={preview} 
          className="w-full h-full object-cover" 
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
            <CloudArrowUpIcon className="w-8 h-8" />
          </div>
          <p className="text-[10px] font-black uppercase tracking-[4px] text-zinc-600 group-hover:text-red-600 transition-colors">{label}</p>
        </div>
      )}
    </AnimatePresence>
    <input type="file" onChange={onChange} className="absolute inset-0 opacity-0 cursor-pointer z-20" />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
      <div className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
        Replace Asset
      </div>
    </div>
  </div>
);