"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";
import { categories } from "../../lib/data";

export default function CategoryPage() {
    const params = useParams();
    const router = useRouter();
    const { category } = params;
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);

    const currentCategory = categories.find((c) => c.slug === category);

    // Handle key press events for lightbox navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (selectedImageIndex === null) return;

            if (e.key === "Escape") {
                setSelectedImageIndex(null);
            } else if (e.key === "ArrowLeft") {
                navigateImage(-1);
            } else if (e.key === "ArrowRight") {
                navigateImage(1);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedImageIndex]);

    if (!currentCategory) {
        return (
            <div className="flex h-screen items-center justify-center bg-white text-[#264c77]">
                <p>Category not found.</p>
            </div>
        );
    }

    const navigateImage = (direction) => {
        if (selectedImageIndex === null) return;
        const newIndex =
            (selectedImageIndex + direction + currentCategory.images.length) %
            currentCategory.images.length;
        setSelectedImageIndex(newIndex);
    };

    return (
        <div className="min-h-screen bg-white text-[#264c77]">
            {/* Header / Intro */}
            <div className="relative h-[50vh] w-full overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${currentCategory.coverImage})` }}
                />
                <div className="absolute inset-0 bg-white/70" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-4 text-4xl font-bold uppercase tracking-widest sm:text-6xl text-[#264c77]"
                    >
                        {currentCategory.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-2xl text-lg text-[#a7937f] sm:text-xl"
                    >
                        {currentCategory.description}
                    </motion.p>
                    <button
                        onClick={() => router.back()}
                        className="absolute left-4 top-4 flex items-center gap-2 bg-[#264c77]/10 px-4 py-2 text-sm backdrop-blur-md transition-colors hover:bg-[#a7937f] hover:text-white"
                    >
                        <ArrowLeft size={16} /> Back
                    </button>
                </div>
            </div>

            {/* Gallery Grid */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {currentCategory.images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="relative aspect-square cursor-pointer overflow-hidden bg-[#a7937f]/20"
                            onClick={() => setSelectedImageIndex(index)}
                        >
                            <img
                                src={img}
                                alt={`${currentCategory.title} ${index + 1}`}
                                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                loading="lazy"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImageIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-sm"
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedImageIndex(null)}
                            className="absolute right-4 top-4 z-50 bg-[#264c77]/10 p-2 text-[#264c77] transition-colors hover:bg-[#a7937f] hover:text-white"
                        >
                            <X size={24} />
                        </button>

                        {/* Navigation Buttons */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                navigateImage(-1);
                            }}
                            className="absolute left-4 z-50 bg-[#264c77]/10 p-2 text-[#264c77] transition-colors hover:bg-[#a7937f] hover:text-white"
                        >
                            <ChevronLeft size={32} />
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                navigateImage(1);
                            }}
                            className="absolute right-4 z-50 bg-[#264c77]/10 p-2 text-[#264c77] transition-colors hover:bg-[#a7937f] hover:text-white"
                        >
                            <ChevronRight size={32} />
                        </button>

                        {/* Main Image */}
                        <motion.img
                            key={selectedImageIndex}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            src={currentCategory.images[selectedImageIndex]}
                            alt="Full screen view"
                            className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
