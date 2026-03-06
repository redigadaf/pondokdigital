"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function TentangSingkat() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Decorative Blur Background Element */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 -left-32 w-80 h-80 bg-[var(--color-secondary)] mix-blend-multiply opacity-50 blur-[100px] rounded-full point-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image & Showcase Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, margin: "-50px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gray-100 aspect-[4/3] border-[6px] border-white">
                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-light)]/20 to-[var(--color-primary)]/40 mix-blend-overlay z-10"></div>
                            {/* Fallback pattern simulating an image showing technology combined with learning */}
                            <div className="w-full h-full bg-slate-800 flex items-center justify-center p-8 relative">
                                <div className="w-full h-full bg-slate-700/50 rounded-lg flex flex-col p-4 shadow-inner ring-1 ring-slate-600/50">
                                    <div className="h-6 w-full max-w-sm flex items-center gap-2 mb-6">
                                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    </div>
                                    <div className="flex gap-4 flex-1">
                                        <div className="w-1/4 h-full bg-slate-600 rounded"></div>
                                        <div className="w-3/4 h-full flex flex-col gap-4">
                                            <div className="w-full h-12 bg-[var(--color-primary-light)]/50 rounded"></div>
                                            <div className="w-full flex-1 bg-slate-600 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Info card */}
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="absolute -bottom-10 -right-6 lg:-right-10 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden md:block"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-[var(--color-secondary)]/50 rounded-full flex items-center justify-center">
                                    <span className="text-2xl font-bold text-[var(--color-primary)]">10K+</span>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800">Santri Aktif</p>
                                    <p className="text-sm text-gray-500">Telah Menggunakan</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, margin: "-50px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2 flex flex-col justify-center"
                    >
                        <div className="inline-block px-3 py-1 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent-dark)] font-bold text-sm mb-4 border border-[var(--color-accent)]/20 w-fit">
                            Tentang Kami
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-6 leading-tight">
                            Dedikasi untuk <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Pesantren Masa Depan</span>
                        </h2>
                        <p className="text-lg text-[var(--color-text-secondary)] mb-8 leading-relaxed">
                            Kami menyadari kompleksitas pengelolaan dalam yayasan dakwah & pendidikan pondok. Karena itu, platform inovatif kami hadir untuk memastikan fokus tenaga pengajar tetap kepada pendidikan akhlak tanpa terganggu administrasi yang membosankan.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {[
                                "Meminimalkan kertas kerja dengan cloud data storage.",
                                "Eksklusif dan dapat dicustom sesuai kebutuhan pesantren.",
                                "Terjamin keamanannya dan dukungan tim teknis 24/7."
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                    <CheckCircle className="text-[var(--color-primary-light)] w-6 h-6 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <button className="btn-primary w-fit shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:-translate-y-1 transition-all rounded-full px-8 py-3">
                            Pelajari Selengkapnya
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
