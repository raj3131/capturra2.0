"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";

const heroImages = [
    "/images/Images/IMG_3027.JPG",
    "/images/Images/IMG_3028.JPG",
    "/images/Images/IMG_3029.JPG",
    "/images/Images/IMG_3030.JPG",
    "/images/Images/IMG_3031.JPG",
    "/images/Images/Image-165.jpg",
    "/images/Images/Image-288.jpg",
    "/images/Images/Image-321.jpg",
];

export default function Hero() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden bg-white">
            {/* Background Image Slider */}
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute inset-0 z-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${heroImages[currentImageIndex]}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-[#264c77]">
                {/* Empty - no text */}
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 transform"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ArrowDown className="h-8 w-8 text-[#264c77]/80" />
                </motion.div>
            </motion.div>
        </section>
    );
}
