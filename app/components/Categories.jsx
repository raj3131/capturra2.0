"use client";
import React from "react";
import { motion } from "framer-motion";
import { categories } from "../lib/data";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

export default function Categories() {
    return (
        <section id="portfolio" className="bg-white p-[50px]">
            {categories.map((category, index) => {
                const isEven = index % 2 === 0;

                return (
                    <div
                        key={category.slug}
                        className="relative min-h-screen w-full flex items-center overflow-hidden mb-[50px] last:mb-0"
                    >
                        {/* Background Image with Parallax Effect */}
                        <motion.div
                            initial={{ scale: 1.2, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.3 }}
                            className="absolute inset-0"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center blur-sm"
                                style={{ backgroundImage: `url('${category.coverImage}')` }}
                            />
                            {/* Gradient Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-${isEven ? 'r' : 'l'} from-black/80 via-black/60 to-transparent`} />
                        </motion.div>

                        {/* Content Container */}
                        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20">
                            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>

                                {/* Text Content */}
                                <motion.div
                                    initial={{ x: isEven ? -100 : 100, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    className={`space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                                >
                                    {/* Category Number */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.3 }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-3"
                                    >
                                        <Camera className="text-[#a7937f] w-6 h-6" />
                                        <span className="text-[#a7937f] font-medium tracking-widest uppercase text-sm">
                                            Category {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </motion.div>

                                    {/* Title */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.4 }}
                                        viewport={{ once: true }}
                                        className="backdrop-blur-md bg-black/30 p-6 border border-white/20"
                                    >
                                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                                            {category.title}
                                        </h2>
                                    </motion.div>

                                    {/* Description */}
                                    <motion.p
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.5 }}
                                        viewport={{ once: true }}
                                        className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl"
                                    >
                                        {category.description}
                                    </motion.p>

                                    {/* Image Count */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.6 }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-2 text-[#a7937f]"
                                    >
                                        <div className="h-px w-12 bg-[#a7937f]" />
                                        <span className="text-sm font-medium">
                                            {category.images.length} Photos
                                        </span>
                                    </motion.div>

                                    {/* CTA Button */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.7 }}
                                        viewport={{ once: true }}
                                    >
                                        <Link href={`/portfolio/${category.slug}`}>
                                            <motion.button
                                                whileHover={{ scale: 1.05, x: 10 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="group relative inline-flex items-center gap-3 bg-white text-[#264c77] px-8 py-4 font-semibold text-lg overflow-hidden transition-all hover:bg-[#a7937f] hover:text-white"
                                            >
                                                <span className="relative z-10">Explore Gallery</span>
                                                <ArrowRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
                                                <div className="absolute inset-0 bg-[#a7937f] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                                            </motion.button>
                                        </Link>
                                    </motion.div>
                                </motion.div>

                                {/* Image Grid Preview */}
                                <motion.div
                                    initial={{ x: isEven ? 100 : -100, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.3 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    className={`${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                                >
                                    <div className="grid grid-cols-2 gap-4">
                                        {category.images.slice(0, 4).map((img, imgIndex) => (
                                            <motion.div
                                                key={imgIndex}
                                                initial={{ opacity: 0, scale: 0.8, rotate: imgIndex % 2 === 0 ? -5 : 5 }}
                                                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                                                transition={{
                                                    duration: 0.6,
                                                    delay: 0.5 + imgIndex * 0.1,
                                                    type: "spring",
                                                    stiffness: 100
                                                }}
                                                viewport={{ once: true }}
                                                whileHover={{ scale: 1.05, zIndex: 10 }}
                                                className={`relative overflow-hidden shadow-2xl ${imgIndex === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-square'
                                                    }`}
                                            >
                                                <img
                                                    src={img}
                                                    alt={`${category.title} ${imgIndex + 1}`}
                                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 0.1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            viewport={{ once: true }}
                            className={`absolute ${isEven ? 'right-0' : 'left-0'} top-1/2 -translate-y-1/2 text-[200px] md:text-[300px] font-bold text-white pointer-events-none select-none`}
                            style={{ lineHeight: 1 }}
                        >
                            {String(index + 1).padStart(2, '0')}
                        </motion.div>
                    </div>
                );
            })}
        </section>
    );
}
