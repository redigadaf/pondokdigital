"use client";

import { motion, Variants } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        name: "Ust. H. Ahmad Dahlan",
        role: "Pengasuh Ponpes Al-Amin",
        content: "Semenjak beralih ke PondokDigital, transparansi laporan keuangan pesantren tidak pernah semudah ini.",
        imageColor: "bg-teal-100"
    },
    {
        name: "Kyai M. Hasyim",
        role: "Pimpinan Asyyarifi",
        content: "Platform yang sangat modern dan cepat diakses, membuat proses pendaftaran santri baru 100% termonitoring.",
        imageColor: "bg-amber-100"
    },
    {
        name: "Bpk. Rahmat",
        role: "Wali Santri",
        content: "Saya sangat lega karena bisa memantau perkembangan nilai anak saya langsung dari layar handphone.",
        imageColor: "bg-blue-100"
    }
];

export default function Testimoni() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };
    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
    };

    return (
        <section className="py-24 bg-gray-50/50 relative overflow-hidden">
            <div className="absolute top-10 left-10 w-32 h-32 bg-[var(--color-primary-light)]/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-[var(--color-accent)]/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16 px-4">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-gray-100 mb-4"
                    >
                        <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]"></span>
                        <span className="text-sm font-semibold text-gray-700">Apa Kata Mereka</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4 leading-tight"
                    >
                        Kepercayaan Dari Ribuan <span className="text-[var(--color-primary)]">Praktisi Pendidikan</span>
                    </motion.h2>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {testimonials.map((testi, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-[var(--shadow-card)] border border-gray-100/60 transition-all duration-300 relative group"
                        >
                            <Quote size={40} className="absolute text-gray-100 top-6 right-6 group-hover:text-[var(--color-secondary)]/50 transition-colors" />
                            <p className="text-[var(--color-text-secondary)] italic leading-relaxed mb-8 relative z-10 text-lg">
                                "{testi.content}"
                            </p>
                            <div className="flex items-center gap-4 border-t border-gray-50 pt-6 mt-auto">
                                <div className={`w-12 h-12 rounded-full ${testi.imageColor} border-2 border-white shadow-sm flex items-center justify-center font-bold text-gray-700 text-lg`}>
                                    {testi.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-[var(--color-text-primary)]">{testi.name}</h4>
                                    <p className="text-sm text-[var(--color-primary-light)] font-medium">{testi.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
