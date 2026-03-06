"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Profil", href: "/profil" },
    { name: "Program", href: "/program" },
    { name: "PPDB", href: "/ppdb" },
    { name: "Berita", href: "/berita" },
    { name: "Kontak", href: "/kontak" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    // Prevent background scrolling when mobile menu is active
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMobileMenuOpen]);

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out font-sans ${isScrolled ? "pt-4 px-4 md:px-8" : "pt-0 px-0"
                }`}
        >
            <div
                className={`mx-auto w-full transition-all duration-500 ease-out relative ${isScrolled
                    ? "max-w-5xl bg-white/80 backdrop-blur-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white/50 rounded-2xl"
                    : "max-w-full bg-white backdrop-blur-none shadow-none border-b border-gray-100 rounded-none"
                    }`}
            >
                {/* Subtle Accent Line */}
                <div className={`absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent transition-opacity duration-500 ${isScrolled ? "opacity-0" : "opacity-80"}`} />

                {/* Main Navbar Container */}
                <nav
                    className={`max-w-6xl mx-auto px-6 flex items-center justify-between relative transition-all duration-500 ease-out ${isScrolled ? "h-[72px]" : "h-[88px]"
                        }`}
                    aria-label="Main Navigation"
                >
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center -mt-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-md"
                        aria-label="PondokDigital Home"
                    >
                        <div className={`relative transition-all duration-300 shrink-0 group-hover:-translate-y-0.5 ${isScrolled ? "h-10 w-auto" : "h-14 w-auto"}`}>
                            <Image
                                src="/logo.png"
                                alt="PondokDigital Logo"
                                width={240}
                                height={56}
                                className="object-contain h-full w-auto drop-shadow-md"
                                priority
                                unoptimized
                            />
                        </div>
                        <span className={`mt-4 font-extrabold font-heading tracking-tight transition-all duration-300 ${isScrolled ? "text-xl mb-1" : "text-[26px]"}`}>
                            <span className="text-[var(--color-text-primary)]">Pondok</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]"> Digital</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex items-center gap-1.5">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className={`text-sm font-semibold transition-all duration-300 px-4 py-2 rounded-full relative flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] hover:-translate-y-0.5 ${isActive
                                            ? "text-[var(--color-primary)] bg-[var(--color-primary)]/10 shadow-sm"
                                            : "text-gray-600 hover:text-[var(--color-primary)] hover:bg-gray-50/80"
                                            }`}
                                        aria-current={isActive ? "page" : undefined}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* CTA Button (Desktop) */}
                    <div className="hidden md:block pl-2">
                        <Link
                            href="/daftar"
                            className={`inline-flex items-center justify-center bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 ${isScrolled
                                ? "px-6 py-2 rounded-full text-xs shadow-[0_6px_15px_-4px_var(--color-primary)] hover:shadow-[0_10px_20px_-6px_var(--color-primary)]"
                                : "px-7 py-2.5 rounded-full text-sm shadow-[0_8px_20px_-6px_var(--color-primary)] hover:shadow-[0_12px_24px_-8px_var(--color-primary)]"
                                }`}
                        >
                            Daftar Sekarang
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle Button */}
                    <button
                        className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-md z-50 relative"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-expanded={isMobileMenuOpen}
                        aria-label="Toggle Navigation Menu"
                    >
                        <span
                            className={`block w-6 h-[2px] bg-[var(--color-primary)] transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "translate-y-[8px] rotate-45" : ""
                                }`}
                        />
                        <span
                            className={`block w-6 h-[2px] bg-[var(--color-primary)] transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "opacity-0" : "opacity-100"
                                }`}
                        />
                        <span
                            className={`block w-6 h-[2px] bg-[var(--color-primary)] transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "-translate-y-[8px] -rotate-45" : ""
                                }`}
                        />
                    </button>
                </nav>
            </div>

            {/* Mobile Navigation Dropdown Menu */}
            <div
                className={`md:hidden absolute top-[88px] left-0 w-full min-h-screen bg-white/95 backdrop-blur-xl flex flex-col transition-all duration-500 ease-out origin-top border-t border-gray-100 shadow-2xl ${isMobileMenuOpen
                    ? "opacity-100 scale-y-100 pointer-events-auto"
                    : "opacity-0 scale-y-95 pointer-events-none"
                    }`}
            >
                <ul className="flex flex-col px-6 py-8 gap-2 h-full max-h-[calc(100vh-5.5rem)] overflow-y-auto pb-24">
                    {navLinks.map((link, idx) => {
                        const isActive = pathname === link.href;
                        return (
                            <li
                                key={link.name}
                                style={{ transitionDelay: `${isMobileMenuOpen ? idx * 50 : 0}ms` }}
                                className={`transform transition-all duration-500 ease-out flex-shrink-0 ${isMobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                                    }`}
                            >
                                <Link
                                    href={link.href}
                                    className={`flex items-center text-lg font-semibold transition-all duration-200 px-4 py-3 rounded-2xl ${isActive
                                        ? "text-[var(--color-primary)] bg-[var(--color-primary)]/10"
                                        : "text-gray-600 hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5"
                                        }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        );
                    })}

                    <li
                        style={{ transitionDelay: `${isMobileMenuOpen ? 300 : 0}ms` }}
                        className={`mt-6 pt-6 border-t border-gray-100 transform transition-all duration-500 flex-shrink-0 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                            }`}
                    >
                        <Link
                            href="/daftar"
                            className="flex items-center justify-center bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white w-full py-4 rounded-2xl text-base font-semibold transition-all duration-300 shadow-[0_8px_20px_-6px_var(--color-primary)] hover:shadow-[0_12px_24px_-8px_var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Daftar Sekarang
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    );
}
