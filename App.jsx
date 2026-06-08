import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Konfigurasi Animasi Studio
const visualReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const marqueeVariants = {
  animate: {
    x: ['0%', '-50%'],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 12,
        ease: "linear",
      },
    },
  },
};

export default function App() {
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    { id: "01", title: "ABSENSI FACE ID & QR", cat: "Full-stack Web", year: "2026", desc: "Sistem manajemen absensi real-time terintegrasi deteksi wajah cerdas." },
    { id: "02", title: "MOTOR RENTAL FILAMENT", cat: "Laravel System", year: "2026", desc: "Aplikasi penyewaan motor dengan dashboard admin Filament PHP yang dinamis." },
    { id: "03", title: "TASK MANAGER APP", cat: "Android Kotlin", year: "2025", desc: "Aplikasi produktivitas harian berbasis Room Database dan Jetpack Compose." },
    { id: "04", title: "SPK PENENTUAN LAHAN", cat: "Data Science", year: "2025", desc: "Sistem Pengambilan Keputusan penentuan lokasi tanah strategis." }
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] font-sans antialiased selection:bg-white selection:text-black">
      
      {/* 1. FIXED PREMIUM NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#09090b]/70 backdrop-blur-md border-b border-white/5 px-6 py-4 flex justify-between items-center text-xs font-mono tracking-widest uppercase">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-bold text-white cursor-pointer hover:opacity-70 transition"
        >
          © PORTFOLIO//EMHA FALSA
        </motion.span>
        <div className="flex gap-8 text-[#a1a1aa]">
          <a href="#works" className="hover:text-white transition duration-300">Selected Works</a>
          <a href="#about" className="hover:text-white transition duration-300">About</a>
        </div>
      </nav>

      {/* 2. HERO SECTION: BOLD TYPOGRAPHY & STUDIO STATEMENT */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto border-x border-white/5 min-h-[85vh] flex flex-col justify-between">
        <div className="w-full">
          <p className="text-xs font-mono uppercase tracking-widest text-[#a1a1aa] mb-6">
            [ Available for Freelance & Full-time Roles ]
          </p>
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11vw] sm:text-[9vw] leading-[0.95] font-black tracking-tighter uppercase text-white"
          >
            Creative <br /> Developer
          </motion.h1>
        </div>

        <div className="grid md:grid-cols-12 gap-6 mt-12 pt-8 border-t border-white/5 items-end">
          <div className="md:col-span-6">
            <p className="text-sm md:text-base text-[#a1a1aa] max-w-lg leading-relaxed font-light">
              Membangun produk digital dengan fondasi kode yang kokoh serta estetika visual tingkat tinggi. Berfokus pada pengembangan ekosistem web modern dan aplikasi mobile interaktif.
            </p>
          </div>
          <div className="md:col-span-6 md:justify-self-end text-left md:text-right font-mono text-xs text-[#71717a] space-y-1">
            <p>BASED IN INDONESIA</p>
            <p>SPECIALIZED IN LARAVEL & REACT JS</p>
          </div>
        </div>
      </section>

      {/* 3. INFINITE RUNNING TEXT MARQUEE */}
      <div className="w-full bg-white text-black py-4 overflow-hidden whitespace-nowrap border-y border-white/10 select-none">
        <div className="flex w-[200%]">
          <motion.div 
            variants={marqueeVariants}
            animate="animate"
            className="flex space-x-12 text-sm font-black font-mono uppercase tracking-wider"
          >
            <span>• VISUAL REFINEMENT</span>
            <span>• CLEAN ARCHITECTURE</span>
            <span>• INTERACTIVE MOTION</span>
            <span>• FRONTEND ENGINEERING</span>
            <span>• BACKEND ROBUSTNESS</span>
            <span>• VISUAL REFINEMENT</span>
            <span>• CLEAN ARCHITECTURE</span>
            <span>• INTERACTIVE MOTION</span>
            <span>• FRONTEND ENGINEERING</span>
            <span>• BACKEND ROBUSTNESS</span>
          </motion.div>
        </div>
      </div>

      {/* 4. SELECTED WORKS (AGENCY/STUDIO EDITORIAL STYLE) */}
      <section id="works" className="max-w-7xl mx-auto border-x border-white/5 py-24 px-6">
        <div className="mb-16">
          <span className="text-xs font-mono text-[#71717a] uppercase block mb-2">[ 01 // SHOWCASE ]</span>
          <h2 className="text-3xl font-bold tracking-tight uppercase">Selected Projects</h2>
        </div>

        {/* List Berbasis Garis Minimalis */}
        <div className="border-t border-white/10">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={visualReveal}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative border-b border-white/10 py-8 grid md:grid-cols-12 gap-4 items-center cursor-pointer transition-colors duration-300 hover:bg-white/[0.02]"
            >
              {/* Kolom ID & Kategori */}
              <div className="md:col-span-2 font-mono text-xs text-[#71717a] flex items-center gap-4">
                <span>{project.id}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white">•</span>
                <span className="text-[#a1a1aa]">{project.cat}</span>
              </div>

              {/* Kolom Judul Utama */}
              <div className="md:col-span-6">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight uppercase group-hover:translate-x-2 transition-transform duration-300 text-white group-hover:text-purple-400">
                  {project.title}
                </h3>
                {/* Deskripsi Tambahan yang Muncul saat Hover */}
                <p className="text-xs text-[#71717a] max-w-md mt-2 h-0 opacity-0 overflow-hidden group-hover:h-auto group-hover:opacity-100 transition-all duration-300">
                  {project.desc}
                </p>
              </div>

              {/* Kolom Tahun */}
              <div className="md:col-span-2 md:text-right font-mono text-xs text-[#71717a]">
                {project.year}
              </div>

              {/* Kolom Aksi */}
              <div className="md:col-span-2 md:text-right text-xs font-mono text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
                VIEW CASE_
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. ABOUT & EXPERTISE (BENTO GRID PATTERN) */}
      <section id="about" className="max-w-7xl mx-auto border-x border-white/5 border-t border-white/5 grid md:grid-cols-2">
        {/* Kolom Kiri */}
        <div className="p-8 border-b md:border-b-0 md:border-r border-white/5 space-y-6">
          <span className="text-xs font-mono text-[#71717a] uppercase block">[ 02 // CAPABILITIES ]</span>
          <h3 className="text-2xl font-bold uppercase tracking-tight">Core Stack & Tech Expertise</h3>
          <p className="text-sm text-[#a1a1aa] leading-relaxed font-light">
            Menggabungkan keandalan arsitektur backend berskala besar dengan kehalusan interaksi antarmuka pengguna di sisi frontend.
          </p>
        </div>

        {/* Kolom Kanan (List Kompetensi) */}
        <div className="grid grid-cols-2 font-mono text-xs divide-x divide-y divide-white/5 border-b border-white/5">
          <div className="p-6 space-y-2">
            <p className="text-[#71717a]">01 / ENGINE</p>
            <p className="text-white font-bold">Laravel (PHP)</p>
            <p className="text-white font-bold">Python & SQLite</p>
          </div>
          <div className="p-6 space-y-2">
            <p className="text-[#71717a]">02 / INTERACTION</p>
            <p className="text-white font-bold">React JS</p>
            <p className="text-white font-bold">Framer Motion</p>
          </div>
          <div className="p-6 space-y-2">
            <p className="text-[#71717a]">03 / INTERFACE</p>
            <p className="text-white font-bold">Tailwind CSS v4</p>
            <p className="text-white font-bold">Figma Wireframing</p>
          </div>
        </div>
      </section>

      {/* 6. EDITORIAL STUDIO FOOTER */}
      <footer className="max-w-7xl mx-auto border-x border-white/5 border-t border-white/5 py-16 px-6 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <h2 className="text-2xl font-black tracking-tighter uppercase mb-2 text-white">Let's build something grand.</h2>
            <p className="text-xs font-mono text-[#71717a]">COLLABORATION OR INQUIRIES — LEAVE A MESSAGE</p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-mono">
            <motion.a whileHover={{ color: "#c084fc" }} href="https://github.com/emhafalsa" target="_blank" rel="noreferrer" className="text-[#a1a1aa]">[ GITHUB ]</motion.a>
            <motion.a whileHover={{ color: "#c084fc" }} href="https://www.instagram.com/emha__falsa" target="_blank" rel="noreferrer" className="text-[#a1a1aa]">[ INSTAGRAM ]</motion.a>
            <motion.a whileHover={{ color: "#c084fc" }} href="https://www.bing.com/ck/a?!&&p=e251c75dadd0de538796264a51dffe2bc2397b7d28034cf3826e508b151032e5JmltdHM9MTc4MDg3NjgwMA&ptn=3&ver=2&hsh=4&fclid=159a71f7-e168-6352-0c33-6495e02d62c7&psq=gmail&u=a1aHR0cHM6Ly9tYWlsLmdvb2dsZS5jb20vbWFpbD9obD1lbg" className="text-[#a1a1aa]">[ EMAIL ]</motion.a>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-[#52525b] mt-12 pt-6 border-t border-white/5 w-full">
          <p>© {new Date().getFullYear()} ALL RIGHTS RESERVED.</p>
          <p>BUILT WITH REACT + TAILWIND V4 + MOTION</p>
        </div>
      </footer>

    </div>
  );
}