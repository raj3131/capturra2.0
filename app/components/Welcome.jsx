"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Welcome() {
    return (
        <section className="bg-white py-32 px-6">
            <div className="max-w-5xl mx-auto text-center">
                {/* Main Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#264c77] mb-6 leading-tight"
                >
                    Welcome to Capturra Studio
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-xl md:text-2xl text-[#a7937f] mb-8 font-light"
                >
                    Where Every Moment Becomes a Timeless Memory
                </motion.p>

                {/* Description */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="space-y-6 text-lg md:text-xl text-[#264c77] leading-relaxed"
                >
                    <p>
                        At Capturra Studio, we believe that photography is more than just capturing images—it's about
                        preserving emotions, telling stories, and creating art that lasts a lifetime.
                    </p>
                    <p>
                        From intimate beach portraits to grand destination weddings, from vibrant cultural celebrations
                        to sleek automotive photography, we bring passion, creativity, and precision to every frame.
                    </p>
                </motion.div>

                {/* Decorative Line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="mt-12 h-px w-48 mx-auto bg-[#a7937f]"
                />

                {/* Call to Action Text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-12 text-lg text-[#a7937f] italic"
                >
                    Explore our portfolio and discover the essence of visual storytelling
                </motion.p>
            </div>
        </section>
    );
}
