"use client";

import { motion, Variants } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, LineChart } from "lucide-react";

const features = [
    {
        title: "Mudah Digunakan",
        description: "Antarmuka modern dan intuitif yang dirancang khusus untuk kenyamanan pengurus pesantren dalam aktivitas sehari-hari.",
        icon: <Zap className="text-[var(--color-accent)] w-6 h-6" />
    },
    {
        title: "Sistem Terintegrasi",
        description: "Satu platform untuk semua, dari pendaftaran santri baru, ujian, hingga pembayaran SPP dan akomodasi.",
        icon: <CheckCircle2 className="text-[var(--color-primary)] w-6 h-6" />
    },
    {
        title: "Aman & Handal",
        description: "Data santri dan keuangan tersimpan dengan aman melalui sistem enkripsi tingkat tinggi di cloud terpercaya.",
        icon: <ShieldCheck className="text-[var(--color-accent)] w-6 h-6" />
    },
    {
        title: "Laporan Real-Time",
        description: "Pantau perkembangan akademik santri dan laporan transaksi keuangan secara transparan kapan saja.",
        icon: <LineChart className="text-[var(--color-primary)] w-6 h-6" />
    }
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

export default function Keunggulan() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block px-3 py-1 rounded-full bg-[var(--color-secondary)] text-[var(--color-primary-dark)] font-medium text-sm mb-4"
                    >
                        Mengapa Memilih Kami?
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4"
                    >
                        Keunggulan PondokDigital
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[var(--color-text-secondary)] text-lg"
                    >
                        Solusi inovatif untuk menyederhanakan pengelolaan pesantren ke tahap selanjutnya.
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {features.map((feature, idx) => (
                        <motion.div key={idx} variants={itemVariants} className="card group hover:-translate-y-2 transition-transform duration-300 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)]">
                            <div className="w-14 h-14 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
