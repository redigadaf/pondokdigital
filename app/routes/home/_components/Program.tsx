"use client";

import { motion, Variants } from "framer-motion";
import { GraduationCap, Wallet, Laptop, ClipboardList } from "lucide-react";

export default function Program() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };
    const itemVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95, y: 30 },
        visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
    };

    return (
        <section className="py-24 bg-[var(--color-background)]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary-light)]/20 text-[var(--color-primary-dark)] font-medium text-sm mb-4 border border-[var(--color-primary)]/10"
                    >
                        Layanan Utama
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4"
                    >
                        Sistem Informasi <span className="text-[var(--color-primary)]">Santri & Yayasan</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-lg text-[var(--color-text-secondary)]"
                    >
                        Kelola lembaga bimbingan lebih cepat dan tepat dalam satu ekosistem yang terpadu.
                    </motion.p>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-50px" }}
                >
                    {/* Card 1 */}
                    <motion.div variants={itemVariants} className="group overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col content-between">
                        <div className="h-48 bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-primary-light)] p-8 flex items-center justify-center relative overflow-hidden">
                            <GraduationCap size={120} className="text-white opacity-20 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-500" />
                            <h3 className="text-3xl font-extrabold text-white z-10 drop-shadow-sm self-start w-full">Sistem<br />Akademik</h3>
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <p className="text-[var(--color-text-secondary)] leading-relaxed flex-1">Manajemen absensi, penilaian tugas, jadwal pelajaran, hingga e-rapor wali santri dengan akurasi terjamin.</p>
                            <button className="text-[var(--color-primary)] font-semibold flex items-center gap-2 mt-6 group-hover:underline w-fit">Pelajari Modul Ini <ArrowRightIcon /></button>
                        </div>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div variants={itemVariants} className="group overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col content-between">
                        <div className="h-48 bg-gradient-to-tr from-[#0F172A] to-[#334155] p-8 flex items-center justify-center relative overflow-hidden">
                            <Wallet size={120} className="text-white opacity-20 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-500" />
                            <h3 className="text-3xl font-extrabold text-white z-10 drop-shadow-sm self-start w-full">Keuangan<br />Digital</h3>
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <p className="text-[var(--color-text-secondary)] leading-relaxed flex-1">Pembayaran SPP, pendaftaran, laporan tagihan harian berbasis digital dan Virtual Account (VA).</p>
                            <button className="text-[var(--color-primary)] font-semibold flex items-center gap-2 mt-6 group-hover:underline w-fit">Pelajari Modul Ini <ArrowRightIcon /></button>
                        </div>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div variants={itemVariants} className="group overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col content-between">
                        <div className="h-48 bg-gradient-to-tr from-[var(--color-accent-dark)] to-[var(--color-accent)] p-8 flex items-center justify-center relative overflow-hidden">
                            <Laptop size={120} className="text-white opacity-20 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-500" />
                            <h3 className="text-3xl font-extrabold text-white z-10 drop-shadow-sm self-start w-full">PPDB<br />Online</h3>
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <p className="text-[var(--color-text-secondary)] leading-relaxed flex-1">Kemudahan registrasi murid baru secara online, dilengkapi dashboard pantauan hingga status administrasi pendaftar.</p>
                            <button className="text-[var(--color-primary)] font-semibold flex items-center gap-2 mt-6 group-hover:underline w-fit">Pelajari Modul Ini <ArrowRightIcon /></button>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}

function ArrowRightIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right">
            <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
        </svg>
    );
}
