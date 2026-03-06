"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Users, Banknote, Building2, Smile } from "lucide-react";

const stats = [
    { label: "Cabang Pesantren", value: 120, suffix: "+", icon: Building2 },
    { label: "Santri Aktif Terdaftar", value: 12500, suffix: "+", icon: Users },
    { label: "Total Transaksi/Bulan", value: 5.5, suffix: "M+", icon: Banknote },
    { label: "Kepuasan Wali Santri", value: 99, suffix: "%", icon: Smile },
];

export default function Statistik() {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <section className="py-20 bg-[var(--color-primary-dark)] text-white relative overflow-hidden">
            {/* Background Decorative Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--color-primary-light)_0%,_transparent_70%)] blur-[50px]"></div>
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(#ffffff20 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    onViewportEnter={() => setIsVisible(true)}
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center"
                >
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.8, delay: index * 0.15 }}
                                className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
                            >
                                <div className="p-4 rounded-full bg-white/10 text-[var(--color-secondary)] mb-4">
                                    <Icon size={32} />
                                </div>
                                <h3 className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight">
                                    {/* Pseudo counter logic just for presentation */}
                                    <Counter to={stat.value} duration={2} visible={isVisible} />{stat.suffix}
                                </h3>
                                <p className="text-[var(--color-secondary)]/80 font-medium">{stat.label}</p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}

// A simple counter component that animates counting up
function Counter({ to, duration, visible }: { to: number; duration: number; visible: boolean }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!visible) return;

        let start = 0;
        const end = to;
        if (start === end) return;

        const totalDuration = duration * 1000;
        const incrementTime = 30; // ms
        const increments = Math.ceil(totalDuration / incrementTime);
        const step = (end - start) / increments;

        const timer = setInterval(() => {
            start += step;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Number(start.toFixed(1)));
            }
        }, incrementTime);

        return () => clearInterval(timer);
    }, [to, duration, visible]);

    return <span>{count}</span>;
}
