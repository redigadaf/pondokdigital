"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Youtube, MapPin, Mail, Phone, Clock } from "lucide-react";

export default function Footer() {
    const [isVisible, setIsVisible] = useState(false);
    const footerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 } // Trigger when 10% of footer is visible
        );

        if (footerRef.current) {
            observer.observe(footerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const navLinks = [
        { name: "Beranda", href: "/" },
        { name: "Profil", href: "/profil" },
        { name: "Program", href: "/program" },
        { name: "PPDB", href: "/ppdb" },
        { name: "Berita", href: "/berita" },
        { name: "Kontak", href: "/kontak" },
    ];

    const programLinks = [
        { name: "Tahfidz Al-Qur'an", href: "#" },
        { name: "Madrasah Diniyah", href: "#" },
        { name: "Pendidikan Formal", href: "#" },
        { name: "Ekstrakurikuler", href: "#" },
    ];

    return (
        <footer
            ref={footerRef}
            className={`bg-[var(--color-primary-dark)] text-white relative transition-all duration-1000 ease-out transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
        >
            {/* Top Clean Accent Line */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-60" />

            {/* Main Footer Container */}
            <div className="max-w-6xl mx-auto px-6 py-10 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">

                    {/* Column 1 - Logo & Description */}
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-md w-fit group">
                            <div className="flex items-center">
                                <div className="relative h-14 w-auto shrink-0 group-hover:-translate-y-0.5 transition-all duration-300">
                                    <Image
                                        src="/logo.png"
                                        alt="PondokDigital Logo"
                                        width={240}
                                        height={56}
                                        className="object-contain h-full w-auto drop-shadow-md brightness-0 invert"
                                        unoptimized
                                    />
                                </div>
                                <span className="mt-4 font-extrabold font-heading tracking-tight transition-all duration-300 text-[26px]">
                                    <span className="text-white">Pondok</span>
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-yellow-400"> Digital</span>
                                </span>
                            </div>
                        </Link>
                        <p className="text-sm leading-relaxed max-w-xs text-white/70">
                            Mendidik Generasi Masa Depan dengan Nilai Islami & Kompetensi Digital.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <a href="#" aria-label="Instagram" className="flex items-center justify-center w-8 h-8 rounded-full border border-white/20 hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">
                                <Instagram className="w-3.5 h-3.5 text-white group-hover:text-[var(--color-primary-dark)] transition-colors" />
                            </a>
                            <a href="#" aria-label="Facebook" className="flex items-center justify-center w-8 h-8 rounded-full border border-white/20 hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">
                                <Facebook className="w-3.5 h-3.5 text-white group-hover:text-[var(--color-primary-dark)] transition-colors" />
                            </a>
                            <a href="#" aria-label="YouTube" className="flex items-center justify-center w-8 h-8 rounded-full border border-white/20 hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">
                                <Youtube className="w-3.5 h-3.5 text-white group-hover:text-[var(--color-primary-dark)] transition-colors" />
                            </a>
                        </div>
                    </div>

                    {/* Column 2 - Navigation */}
                    <div>
                        <h3 className="text-base font-bold bg-gradient-to-r from-[var(--color-accent)] to-yellow-400 bg-clip-text text-transparent font-heading mb-4 tracking-wide">Navigasi</h3>
                        <ul className="flex flex-col gap-3">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/70 hover:text-[var(--color-accent)] transition-colors duration-300 relative group inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] rounded-sm font-medium"
                                    >
                                        {link.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[var(--color-accent)] transition-all duration-300 ease-out group-hover:w-1/2" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 - Program Unggulan */}
                    <div>
                        <h3 className="text-base font-bold bg-gradient-to-r from-[var(--color-accent)] to-yellow-400 bg-clip-text text-transparent font-heading mb-4 tracking-wide">Program Unggulan</h3>
                        <ul className="flex flex-col gap-3">
                            {programLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/70 hover:text-[var(--color-accent)] transition-colors duration-300 relative group inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] rounded-sm font-medium"
                                    >
                                        {link.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[var(--color-accent)] transition-all duration-300 ease-out group-hover:w-1/2" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4 - Kontak Kami */}
                    <div>
                        <h3 className="text-base font-bold bg-gradient-to-r from-[var(--color-accent)] to-yellow-400 bg-clip-text text-transparent font-heading mb-4 tracking-wide">Kontak Kami</h3>
                        <ul className="flex flex-col gap-3">
                            <li className="flex items-start gap-4">
                                <MapPin className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
                                <span className="text-sm leading-relaxed text-white/70">Jl. Pesantren Modern No. 123, Kota Islami, Provinsi Harmoni 12345</span>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <Mail className="w-5 h-5 text-[var(--color-accent)] group-hover:text-white transition-colors" />
                                <a href="mailto:info@pondokdigital.com" className="text-sm text-white/70 group-hover:text-white transition-colors duration-200 font-medium">
                                    info@pondokdigital.com
                                </a>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <Phone className="w-5 h-5 text-[var(--color-accent)] group-hover:text-white transition-colors" />
                                <a href="tel:+6281234567890" className="text-sm text-white/70 group-hover:text-white transition-colors duration-200 font-medium">
                                    +62 812 3456 7890
                                </a>
                            </li>
                            <li className="flex items-center gap-4">
                                <Clock className="w-5 h-5 text-[var(--color-accent)]" />
                                <span className="text-sm text-white/70 font-medium">Senin - Jumat, 08:00 - 16:00</span>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>

            {/* Sub-Footer (Bottom Bar) */}
            <div className="border-t border-white/10">
                <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-center md:text-left text-white/60 font-medium tracking-wide">
                        &copy; {new Date().getFullYear()} PondokDigital. All rights reserved.
                    </p>
                    <div className="flex items-center justify-center gap-6 text-xs text-white/60 font-medium">
                        <Link href="/privacy" className="hover:text-white transition-all duration-200">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-white transition-all duration-200">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
