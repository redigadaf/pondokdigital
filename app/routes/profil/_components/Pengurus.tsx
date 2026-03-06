"use client";

import { motion, Variants } from "framer-motion";
import { User } from "lucide-react";

const pengurus = [
    { name: "K.H. Abdurrahman Wahid", role: "Pengasuh Pondok", desc: "Alumni Al-Azhar Kairo, fokus dalam pengembangan kurikulum.", bgColor: "bg-blue-100" },
    { name: "Ust. Ahmad Syauqi", role: "Kepala Madrasah", desc: "Pakar di bidang administrasi sekolah dan digitalisasi madrasah.", bgColor: "bg-emerald-100" },
    { name: "Dr. Laila Fitriani", role: "Kepala Bidang Akademik", desc: "Berpengalaman mengawasi riset pendidikan pesantren.", bgColor: "bg-rose-100" },
    { name: "Ust. M. Ridwan", role: "Pengurus Kesantrian", desc: "Ujung tombak pembinaan akhlaq dan kedisiplinan santri setiap hari.", bgColor: "bg-amber-100" },
];

export default function Pengurus() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
    };

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.8 }}
                        className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-6"
                    >
                        Dewan <span className="text-[var(--color-primary)]">Pengurus</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false, amount: 0.8 }}
                        className="text-[var(--color-text-secondary)] text-lg"
                    >
                        PondokDigital dibimbing dan diarahkan oleh para asatidz berpengalaman untuk menjaga mutu pendidikan yang tinggi.
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {pengurus.map((p, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group text-center"
                        >
                            <div className="relative w-32 h-32 mx-auto mb-6">
                                <div className={`absolute inset-0 ${p.bgColor} rounded-full transition-transform duration-500 group-hover:scale-110 opacity-50`}></div>
                                <div className="absolute inset-2 bg-gray-50 rounded-full border border-gray-200 shadow-inner flex items-center justify-center overflow-hidden z-10">
                                    <User size={48} className="text-gray-300" />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-1">{p.name}</h3>
                            <p className="text-sm font-semibold text-[var(--color-primary)] mb-4">{p.role}</p>
                            <p className="text-sm text-gray-500 leading-relaxed font-light px-2">
                                {p.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
