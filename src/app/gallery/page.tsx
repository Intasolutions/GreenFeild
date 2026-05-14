"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Camera } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const images = [
  "/img/img1.png", "/img/img2.png", "/img/img3.png",
  "/img/img4.png", "/img/img5.png", "/img/img6.png",
  "/img/img7.png", "/img/img8.png"
];

export default function Gallery() {
  return (
    <div className="bg-white min-h-screen text-[#1a1a1a] font-sans">
      {/* Split Hero Section */}
      <section className="relative pt-32 lg:pt-48 pb-24 overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
            
            {/* Left Content */}
            <div className="flex-1 space-y-10 order-2 lg:order-1">
              <motion.div
                initial="initial"
                animate="animate"
                className="space-y-8"
              >
                <motion.div
                  variants={fadeInUp}
                  className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest bg-primary/5 px-4 py-2 rounded-full"
                >
                  <Camera size={14} /> Visual Tour
                </motion.div>
                
                <motion.h1 
                  variants={fadeInUp}
                  className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight"
                >
                  Our <br /> 
                  <span className="text-primary">Gallery.</span>
                </motion.h1>
                
                <motion.p 
                  variants={fadeInUp}
                  className="text-lg text-black/50 max-w-md leading-relaxed"
                >
                  Take a visual journey through Green Field Apartments. From our elegant suites to the surrounding serene nature.
                </motion.p>
              </motion.div>
            </div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex-1 relative w-full order-1 lg:order-2"
            >
              <div className="relative aspect-[4/3] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/img/img7.png"
                  alt="Modern Common Kitchen at Green Field Apartments Wayanad"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Masonry-style Grid */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="relative rounded-3xl overflow-hidden group shadow-sm hover:shadow-2xl transition-all duration-700"
              >
                <Image 
                  src={src} 
                  alt={`Green Field Apartments Wayanad Gallery Image ${i + 1} - Premium Room and Interior`} 
                  width={800} 
                  height={1000} 
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 text-white">
                    <Sparkles size={24} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
