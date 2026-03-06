"use client";

import { motion, Variants } from "framer-motion";
import { Target, Lightbulb, Compass, Award } from "lucide-react";

export default function VisiMisi() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
    };

    const missions = [
        {
            icon: <Lightbulb size={28} className="text-white" />,
            title: "Pendidikan Berbasis Akhlaq",
            desc: "Menyelenggarakan pendidikan yang mengutamakan adab, akhlaqul karimah, dan nilai-nilai Islami.",
            color: "from-blue-500 to-indigo-600"
        },
        {
            icon: <Compass size={28} className="text-white" />,
            title: "Pengembangan Karakter Mandiri",
            desc: "Melatih santri untuk mandiri, disiplin, dan memiliki jiwa kepemimpinan di masyarakat.",
            color: "from-emerald-500 to-teal-600"
        },
        {
            icon: <Target size={28} className="text-white" />,
            title: "Integrasi Teknologi",
            desc: "Memasyarakatkan teknologi kepada santri guna memudahkan operasional dakwah dan syiar Islam di era digital.",
            color: "from-[var(--color-primary)] to-[var(--color-primary-dark)]"
        },
        {
            icon: <Award size={28} className="text-white" />,
            title: "Lulusan Kompetitif",
            desc: "Menghasilkan lulusan yang siap sedia berkiprah di dunia usaha, dunia industri, serta jenjang pendidikan lanjutan.",
            color: "from-orange-500 to-rose-500"
        }
    ];

    return (
        <section className="py-24 bg-gray-50/50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        className="text-3xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-6"
                    >
                        Visi & <span className="text-[var(--color-primary)]">Misi</span>
                    </motion.h2>

                    {/* Vision Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: 0.4 }}
                        className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 left-0 w-2 h-full bg-[var(--color-accent)]"></div>
                        <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-500">
                            <Target size={200} />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--color-primary)] uppercase tracking-wider mb-4">Visi Utama</h3>
                        <p className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] leading-tight">
                            "Menjadi lembaga pendidikan Islam berbasis teknologi yang mencetak generasi rabbani, unggul dalam Imtaq, dan cakap dalam Iptek."
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {missions.map((m, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-[var(--shadow-card)] border border-gray-100 transition-all duration-300 hover:-translate-y-2 relative"
                        >
                            <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${m.color} shadow-lg`}>
                                {m.icon}
                            </div>
                            <h4 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">{m.title}</h4>
                            <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm">{m.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
