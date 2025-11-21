"use client";
import React from "react";
import Image from "next/image";
import { Instagram, Phone, Mail, MapPin, Facebook, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative bg-white border-t border-[#a7937f]/30 text-[#264c77] py-12 px-4 overflow-hidden">
            {/* Minimal Background Pattern - Subtle Dots */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: `radial-gradient(circle, #a7937f 1px, transparent 1px)`,
                    backgroundSize: '30px 30px'
                }}
            />
            <div className="relative z-10 container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                {/* Brand Section */}
                <div className="flex flex-col items-center md:items-start">
                    {/* Logo */}
                    <div className="relative h-16 w-16 mb-3">
                        <Image
                            src="/images/logo.png"
                            alt="Capturra Studio Logo"
                            fill
                            className="object-contain"
                            style={{ filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 2.0))' }}
                        />
                    </div>
                    <h2 className="text-2xl font-bold text-[#264c77] mb-2">Capturra Studio</h2>
                    <p className="text-sm text-[#a7937f] max-w-xs">
                        Capturing life's most beautiful moments with passion and precision.
                    </p>
                </div>

                {/* Contact Info */}
                <div className="flex flex-col items-center md:items-start space-y-3">
                    <h3 className="text-lg font-semibold text-[#264c77] mb-1">Contact</h3>
                    <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-[#a7937f] transition-colors">
                        <Phone size={18} />
                        <span>+91 98765 43210</span>
                    </a>
                    <a href="mailto:hello@capturra.com" className="flex items-center gap-2 hover:text-[#a7937f] transition-colors">
                        <Mail size={18} />
                        <span>hello@capturra.com</span>
                    </a>
                    <div className="flex items-center gap-2">
                        <MapPin size={18} />
                        <span>Mumbai, India</span>
                    </div>
                </div>

                {/* Social Links */}
                <div className="flex flex-col items-center md:items-start">
                    <h3 className="text-lg font-semibold text-[#264c77] mb-4">Follow Me</h3>
                    <div className="flex gap-4">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#264c77]/10 p-3 hover:bg-[#a7937f] hover:text-white transition-all"
                        >
                            <Instagram size={20} />
                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#264c77]/10 p-3 hover:bg-[#a7937f] hover:text-white transition-all"
                        >
                            <Facebook size={20} />
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#264c77]/10 p-3 hover:bg-[#a7937f] hover:text-white transition-all"
                        >
                            <Twitter size={20} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="relative z-10 mt-12 pt-8 border-t border-[#a7937f]/30 text-center text-sm text-[#a7937f]">
                <p>© {new Date().getFullYear()} Capturra Studio. All Rights Reserved.</p>
            </div>
        </footer>
    );
}
