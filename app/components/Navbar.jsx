"use client";
import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious();
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed left-0 top-0 z-50 w-full text-[#264c77]"
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/* Left Nav */}
                <ul className="hidden space-x-8 font-medium tracking-wide md:flex">
                    {["Home", "Portfolio"].map((item, i) => (
                        <motion.li key={i} whileHover={{ scale: 1.1 }} className="group relative">
                            <a
                                href={`#${item.toLowerCase()}`}
                                className="text-[#264c77] transition-colors duration-300 hover:text-[#a7937f]"
                            >
                                {item}
                            </a>
                            {/* Animated underline */}
                            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#a7937f] transition-all duration-500 group-hover:w-full"></span>
                        </motion.li>
                    ))}
                </ul>

                {/* Center Logo + Brand */}
                <div className="flex flex-col items-center">
                    {/* Logo */}
                    <motion.div
                        initial={{ rotate: -15, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ duration: 1, type: "spring" }}
                        className="relative h-14 w-14 md:h-16 md:w-16"
                    >
                        <Image
                            src="/images/logo.png"
                            alt="Capturra Studio Logo"
                            fill
                            className="object-contain drop-shadow-lg"
                            priority
                        />
                    </motion.div>

                    {/* Brand Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-center mt-1"
                    >
                        <h1 className="text-xl font-bold text-[#264c77] md:text-2xl">
                            Capturra Studio
                        </h1>
                        <p className="text-xs text-[#a7937f] tracking-wider uppercase">
                            Essence
                        </p>
                    </motion.div>
                </div>

                {/* Right Nav */}
                <ul className="hidden space-x-8 font-medium tracking-wide md:flex">
                    {["Contact"].map((item, i) => (
                        <motion.li key={i} whileHover={{ scale: 1.1 }} className="group relative">
                            <a
                                href={`#${item.toLowerCase()}`}
                                className="text-[#264c77] transition-colors duration-300 hover:text-[#a7937f]"
                            >
                                {item}
                            </a>
                            {/* Animated underline */}
                            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#a7937f] transition-all duration-500 group-hover:w-full"></span>
                        </motion.li>
                    ))}
                </ul>

                {/* Mobile Menu Toggle */}
                <button
                    className="text-[#264c77] md:hidden absolute right-6"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle Menu"
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-3 border-t border-[#a7937f]/30 bg-white/95 px-6 py-4 text-[#264c77] backdrop-blur-md md:hidden"
                >
                    {["Home", "Portfolio", "Contact"].map((item, i) => (
                        <a
                            key={i}
                            href={`#${item.toLowerCase()}`}
                            onClick={() => setMenuOpen(false)}
                            className="block transition-colors duration-300 hover:text-[#a7937f]"
                        >
                            {item}
                        </a>
                    ))}
                </motion.div>
            )}
        </motion.nav>
    );
}
