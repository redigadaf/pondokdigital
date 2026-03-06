"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

export default function Hero() {
    const { scrollY } = useScroll();
    // Parallax scrolling effects
    const y1 = useTransform(scrollY, [0, 500], [0, 100]);
    const y2 = useTransform(scrollY, [0, 500], [0, -100]);
    const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
    };

    return (
        <section className="relative min-h-[calc(100vh-80px)] md:h-screen md:min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-50">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-secondary)_0%,transparent_30%),radial-gradient(circle_at_bottom_left,var(--color-primary-light)_0%,transparent_20%)] opacity-40"></div>

            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,white,transparent_80%)]"></div>

            {/* Floating Elements (Moving Abstract Shapes loop) */}
            <motion.div
                animate={{
                    y: [-25, 25, -25],
                    rotate: [0, 45, 90, 45, 0],
                    borderRadius: ["20%", "40%", "20%"]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute top-[20%] left-[10%] w-20 h-20 bg-gradient-to-tr from-[var(--color-primary-light)] to-[var(--color-primary)] opacity-10 hidden md:block blur-sm"
            />

            <motion.div
                animate={{
                    y: [30, -30, 30],
                    rotate: [0, -45, -90, -45, 0],
                    scale: [1, 1.2, 1]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: 1 }}
                className="absolute bottom-[20%] right-[15%] w-24 h-24 border-2 border-[var(--color-accent)] rounded-full opacity-20 hidden md:block border-dashed"
            />

            <motion.div
                animate={{
                    x: [-15, 15, -15],
                    y: [-15, 15, -15],
                    rotate: [0, 180, 360]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 2 }}
                className="absolute top-[40%] right-[5%] w-12 h-12 bg-[var(--color-secondary)] rounded-md opacity-20 hidden lg:block rotate-12 blur-[2px]"
            />

            {/* Abstract Background Blurs */}
            <motion.div
                style={{ y: y1 }}
                className="absolute top-10 -left-10 w-72 h-72 bg-gradient-to-br from-[var(--color-primary)]/20 to-transparent rounded-full mix-blend-multiply blur-3xl pointer-events-none"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                style={{ y: y2 }}
                className="absolute bottom-10 -right-10 w-80 h-80 bg-gradient-to-tl from-[var(--color-accent)]/20 to-transparent rounded-full mix-blend-multiply blur-3xl pointer-events-none"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            <motion.div
                style={{ opacity: opacityHero }}
                className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center pt-16 md:pt-0"
            >
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl mx-auto text-center"
                >
                    {/* Badge Pill */}
                    <motion.div variants={itemVariants} className="flex justify-center mb-4 md:mb-5">
                        <div className="relative inline-flex overflow-hidden rounded-full p-[1px]">
                            <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,var(--color-primary-light)_0%,var(--color-primary-dark)_50%,var(--color-primary-light)_100%)]" />
                            <div className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-white/95 px-4 py-1.5 text-xs sm:text-sm font-medium text-[var(--color-primary-dark)] backdrop-blur-3xl gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent-dark)]"></span>
                                </span>
                                Digitalisasi Pesantren Semakin Mudah
                            </div>
                        </div>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[var(--color-text-primary)] leading-[1.1] tracking-tight mb-4 md:mb-5">
                        Platform Manajemen <br />
                        <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-light)] mt-2 pb-2">
                            Islami Modern
                            <motion.svg
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                                className="absolute w-full h-3 sm:h-4 bottom-0 left-0 text-[var(--color-accent)]/40"
                                viewBox="0 0 100 20" preserveAspectRatio="none"
                            >
                                <path d="M0 10 Q50 20 100 10" fill="transparent" stroke="currentColor" strokeWidth="6" />
                            </motion.svg>
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p variants={itemVariants} className="text-sm sm:text-base md:text-lg text-[var(--color-text-secondary)] mb-6 md:mb-8 max-w-2xl mx-auto font-light leading-relaxed px-4 sm:px-0">
                        PondokDigital membantu pesantren mengelola administrasi, akademik, keuangan, hingga PPDB dengan interaktif, transparan, dan terintegrasi secara cloud.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 md:mb-10 px-4 sm:px-0">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative inline-flex h-11 sm:h-12 items-center justify-center overflow-hidden rounded-full bg-[var(--color-primary)] px-5 sm:px-7 font-medium text-white shadow-xl shadow-[var(--color-primary)]/20 transition-all focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 w-full sm:w-auto"
                        >
                            <span className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] transition-opacity opacity-0 group-hover:opacity-100"></span>
                            <span className="relative flex items-center gap-2 text-sm sm:text-base">
                                Coba Gratis Sekarang
                                <ArrowRight className="transition-transform group-hover:translate-x-1" size={18} />
                            </span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 sm:gap-3 rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm px-5 sm:px-7 font-medium text-[var(--color-text-primary)] shadow-sm transition-all hover:bg-white focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 w-full sm:w-auto"
                        >
                            <div className="flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[var(--color-secondary)] text-[var(--color-primary)] transition-transform group-hover:scale-110">
                                <Play size={12} className="fill-current ml-0.5 sm:ml-1 sm:w-3.5 sm:h-3.5" />
                            </div>
                            <span className="text-sm sm:text-base">Tonton Demo</span>
                        </motion.button>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
}
