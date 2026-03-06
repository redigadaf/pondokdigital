"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative bg-gradient-to-br from-[var(--color-primary-dark)] to-[var(--color-primary-light)] rounded-[3rem] p-10 md:p-20 text-center overflow-hidden shadow-2xl"
                >
                    {/* Decorative shapes inside CTA */}
                    <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white opacity-5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-[var(--color-accent)] opacity-20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                        className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl mx-auto flex items-center justify-center mb-8 border border-white/20 shadow-inner"
                    >
                        <Sparkles className="text-[var(--color-secondary)] w-8 h-8" />
                    </motion.div>

                    <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight relative z-10">
                        Siap Melangkah Ke <br />
                        <span className="text-[var(--color-accent)] drop-shadow-sm">Era Digital?</span>
                    </h2>
                    <p className="text-xl text-teal-50 max-w-2xl mx-auto mb-10 font-light relative z-10">
                        Tinggalkan cara lama yang menguras waktu dan tenaga. Mulai modernisasi sistem pesantren Anda secara cerdas, transparan, dan terstruktur sekarang juga.
                    </p>

                    <motion.div
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        <button className="bg-white text-[var(--color-primary-dark)] hover:bg-[var(--color-secondary)] hover:-translate-y-1 font-bold rounded-full px-8 py-4 flex items-center gap-2 shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto justify-center text-lg">
                            Hubungi Tim Kami
                            <ArrowRight size={20} />
                        </button>
                        <button className="bg-transparent text-white border-2 border-white/30 hover:border-white hover:bg-white/10 hover:-translate-y-1 font-bold rounded-full px-8 py-4 transition-all w-full sm:w-auto justify-center text-lg shadow-sm">
                            Coba Simulasi Demo
                        </button>
                    </motion.div>

                    <p className="text-teal-100 text-sm mt-8 opacity-80 z-10 relative">Gratis konsultasi teknis bagi 10 pendaftar pertama hari ini.</p>
                </motion.div>
            </div>
        </section>
    );
}
