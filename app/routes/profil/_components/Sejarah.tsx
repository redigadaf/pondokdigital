"use client";

import { motion } from "framer-motion";
import { History, BookOpen, Layers } from "lucide-react";

export default function Sejarah() {
    return (
        <section className="py-24 bg-white overflow-hidden relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Visual Section */}
                    <div className="w-full lg:w-1/2 relative">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 0.7 }}
                            className="relative z-10 aspect-square max-w-md mx-auto"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-primary-light)] rounded-[3rem] rotate-6 opacity-20"></div>
                            <div className="absolute inset-0 bg-gradient-to-bl from-[var(--color-accent)] to-[var(--color-secondary)] rounded-[3rem] -rotate-3 opacity-30"></div>

                            <div className="absolute inset-4 bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-8 flex flex-col justify-center items-center text-center gap-6">
                                <History size={80} className="text-[var(--color-primary-light)] opacity-80" />
                                <div>
                                    <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">Berdiri Sejak</h3>
                                    <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent-dark)]">
                                        2010
                                    </span>
                                </div>
                                <p className="text-[var(--color-text-secondary)] text-sm mt-4 px-4">
                                    Berawal dari majelis kecil, kini berkembang menjadi institusi pendidikan modern.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Text Section */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-6">
                                Sejarah <span className="text-[var(--color-primary)]">Singkat</span>
                            </h2>
                            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-6">
                                PondokDigital didirikan dengan semangat untuk mengakomodasi kebutuhan pendidikan pesantren yang sesuai dengan tuntutan zaman, tanpa meninggalkan akar tradisi ahlussunnah wal jamaah. Bermula dari sebuah pengajian di surau kecil, tekad luhur para pendiri telah mengubahnya menjadi sebuah kawasan pendidikan yang luas dan terintegrasi digital.
                            </p>
                            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-10">
                                Saat ini, platform manajemen pondok kami telah berevolusi menjadi instrumen utama dalam menjalankan operasional harian. Hal ini membuktikan bahwa perpaduan antara spiritualitas pesantren dengan ekosistem digital dapat meningkatkan mutu, transparansi, dan efisiensi pembelajaran bagi santri.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex gap-4 items-start">
                                    <div className="bg-[var(--color-secondary)] w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                                        <BookOpen className="text-[var(--color-primary-dark)]" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[var(--color-text-primary)] mb-1">Tradisi Keilmuan</h4>
                                        <p className="text-sm text-[var(--color-text-secondary)]">Mempertahankan kajian kitab kuning warisan ulama salaf.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="bg-[var(--color-accent)]/20 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                                        <Layers className="text-[var(--color-accent-dark)]" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[var(--color-text-primary)] mb-1">Inovasi Sistem</h4>
                                        <p className="text-sm text-[var(--color-text-secondary)]">Beralih sepenuhnya ke digitalisasi administrasi & akademik.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
