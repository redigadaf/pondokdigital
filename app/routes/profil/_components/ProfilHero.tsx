"use client";

import { motion } from "framer-motion";

export default function ProfilHero() {

    return (
        <section className="relative overflow-hidden bg-white pt-[110px] pb-24 md:pt-[140px] md:pb-32 mt-[-72px] md:mt-[-88px]">
            {/* Dynamic Animated Gradient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50/80 via-white to-emerald-50/80 z-0"></div>

            {/* Animated Blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-primary)]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"
            />
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--color-accent)]/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3"
            />

            {/* Grid Pattern overlay for texture */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>

            {/* Floating Abstract Shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
                <motion.div
                    animate={{ y: [0, -30, 0], rotate: [0, 45, 0], scale: [1, 1.05, 1] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[15%] left-[8%] md:top-[20%] md:left-[10%] w-16 h-16 md:w-20 md:h-20 rounded-[2rem] bg-gradient-to-tr from-sky-100 to-indigo-50 border border-sky-200/50 shadow-lg backdrop-blur-md opacity-80"
                />
                <motion.div
                    animate={{ y: [0, 40, 0], x: [0, 20, 0], rotate: [0, -90, 0] }}
                    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute top-[25%] right-[5%] md:top-[30%] md:right-[10%] w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-emerald-50 to-teal-100/50 border border-emerald-200/50 shadow-xl opacity-70 backdrop-blur-md"
                />
                <motion.div
                    animate={{ y: [0, -25, 0], scale: [1, 1.15, 1], rotate: [0, 180, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute bottom-[30%] left-[10%] md:bottom-[25%] md:left-[22%] w-12 h-12 md:w-16 md:h-16 rounded-xl bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 backdrop-blur-sm transform rotate-12"
                />
                <motion.div
                    animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[10%] right-[12%] md:bottom-[15%] md:right-[20%] w-32 h-32 md:w-40 md:h-40 border-[2px] md:border-[3px] border-dashed border-[var(--color-primary)]/20 rounded-full"
                />
                <motion.div
                    animate={{ x: [0, 30, 0], y: [0, -20, 0], rotate: [0, 60, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                    className="absolute top-[10%] right-[30%] md:top-[12%] md:right-[35%] w-6 h-6 md:w-10 md:h-10 rounded-lg bg-orange-100/80 border border-orange-200 shadow-sm opacity-80"
                />
                <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                    className="absolute bottom-[40%] right-[5%] w-4 h-4 rounded-full bg-[var(--color-primary)]/40 blur-[1px]"
                />
            </div>

            <div className="container mx-auto px-6 relative z-20 flex flex-col items-center text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white shadow-md border border-gray-100 mb-8 backdrop-blur-md"
                >
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--color-primary)]"></span>
                    </span>
                    <span className="text-sm font-bold text-[var(--color-text-primary)] tracking-wide uppercase">Mengenal Lebih Dekat</span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 text-[var(--color-text-primary)] tracking-tight leading-[1.1]"
                >
                    Profil <br className="md:hidden" />
                    <span className="relative inline-block">
                        <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] via-[#0284c7] to-[var(--color-accent-dark)] pb-2">
                            PondokDigital
                        </span>
                        <motion.span
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
                            className="absolute bottom-2 left-0 w-full h-4 bg-[var(--color-accent)]/30 rounded-full origin-left -z-10"
                        />
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                    className="text-lg md:text-2xl text-[var(--color-text-secondary)] max-w-3xl mx-auto font-medium leading-relaxed"
                >
                    Menghubungkan nilai-nilai luhur <span className="text-[var(--color-primary-dark)] font-bold">pesantren salafiyah</span> dengan kepraktisan teknologi digital modern demi masa depan generasi Islami.
                </motion.p>

                {/* Decorative Line & Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-20 flex flex-col items-center gap-4 hidden md:flex"
                >
                    <p className="text-sm text-[var(--color-text-secondary)] font-bold tracking-widest uppercase opacity-70">Jelajahi</p>
                    <div className="w-[2px] h-16 bg-gradient-to-b from-[var(--color-primary)]/30 to-transparent rounded-full overflow-hidden relative">
                        <motion.div
                            animate={{ y: ["-100%", "200%"] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            className="absolute top-0 w-full h-1/2 bg-[var(--color-primary)] rounded-full"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
