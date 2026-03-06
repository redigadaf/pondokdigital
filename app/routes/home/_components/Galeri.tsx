"use client";

import { motion, Variants } from "framer-motion";


const galleryItems = [
    { id: 1, title: "Fasilitas Asrama", color: "bg-blue-900" },
    { id: 2, title: "Kegiatan Kelas", color: "bg-teal-800" },
    { id: 3, title: "Laboratorium Komputer", color: "bg-emerald-900" },
    { id: 4, title: "Kegiatan Ekstrakurikuler", color: "bg-amber-600" },
    { id: 5, title: "Perpustakaan", color: "bg-indigo-900" },
    { id: 6, title: "Sarana Ibadah", color: "bg-slate-800" },
];

export default function Galeri() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
    };

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 pb-8 border-b border-gray-100 gap-8">
                    <div className="max-w-xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-medium text-xs tracking-wider uppercase mb-4"
                        >
                            Galeri & Dokumentasi
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)]"
                        >
                            Sekilas <span className="text-[var(--color-primary)]">Aktivitas</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-[var(--color-text-secondary)] md:text-right max-w-sm"
                    >
                        Melihat lebih dekat fasilitas pendidikan dan aktivitas pendukung dari kemitraan yang terjalin manis.
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-100px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {galleryItems.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={itemVariants}
                            className="relative group overflow-hidden rounded-2xl aspect-video cursor-pointer shadow-sm hover:shadow-xl transition-shadow"
                        >
                            {/* Fallback pattern for images */}
                            <div className={`w-full h-full ${item.color} transition-transform duration-700 group-hover:scale-110 flex items-center justify-center p-8 relative`}>
                                <div className="w-full h-full bg-black/10 absolute inset-0"></div>
                                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center relative z-10 text-white group-hover:rotate-12 transition-transform">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-camera"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>
                                </div>
                            </div>

                            {/* Gradient Overlay & Title */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="bg-[var(--color-primary)] text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block shadow-sm">Foto</span>
                                <h3 className="text-xl font-bold text-white drop-shadow-md">{item.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-8 rounded-full transition-colors flex items-center gap-2 mx-auto">
                        Lihat Selengkapnya
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
