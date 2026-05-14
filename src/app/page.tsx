"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  ArrowRight, MapPin, Wifi, Car, Coffee, ShieldCheck
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.4], [0, 50]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <div className="bg-white min-h-screen text-[#1a1a1a] font-sans">
      {/* Simple Split Hero - Reverting to Perfect Sizes */}
      <section ref={targetRef} className="relative pt-32 lg:pt-48 pb-24 overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
            
            {/* Left Content - Perfect Bold Sizes */}
            <motion.div 
              style={{ opacity, y, scale }}
              className="flex-1 space-y-10 order-2 lg:order-1"
            >
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="space-y-8"
              >
                <motion.div
                  variants={fadeInUp}
                  className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest bg-primary/5 px-4 py-2 rounded-full"
                >
                  <MapPin size={14} /> Mananthavady, Wayanad
                </motion.div>
                
                <motion.h1 
                  variants={fadeInUp}
                  className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight"
                >
                  Green Field <br /> 
                  <span className="text-primary">Apartments.</span>
                </motion.h1>
                
                <motion.p 
                  variants={fadeInUp}
                  className="text-lg text-black/50 max-w-md leading-relaxed"
                >
                  Boutique serviced living in the heart of Kerala. Experience modern luxury blended with the serenity of nature.
                </motion.p>
                
                <motion.div 
                  variants={fadeInUp}
                  className="flex flex-wrap gap-4 pt-4"
                >
                  <Link
                    href="/contact"
                    className="bg-primary text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-secondary transition-all shadow-md active:scale-95"
                  >
                    Book Now
                  </Link>
                  <Link
                    href="/apartments"
                    className="bg-white border border-border text-black px-10 py-4 rounded-xl font-bold text-lg hover:bg-muted transition-all active:scale-95"
                  >
                    View Rooms
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Image - Deep Parallax Effect */}
            <div className="flex-1 relative w-full order-1 lg:order-2">
              <motion.div
                style={{ y: imgY }}
                className="relative aspect-[4/3] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white"
              >
                <Image
                  src="/img/img1.png"
                  alt="Green Field Apartments Wayanad - Premium Boutique Stay Exterior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover scale-110"
                  priority
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-border hidden md:flex items-center gap-4 z-10"
              >
                 <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <ShieldCheck size={20} />
                 </div>
                 <span className="text-xs font-bold uppercase tracking-widest opacity-60">Verified Premium Stay</span>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Property Showcase - Standard Sizes */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20 space-y-4"
          >
            <h2 className="text-3xl font-bold tracking-tight">Our Spaces</h2>
            <p className="text-black/40 font-bold uppercase tracking-widest text-[10px]">Real Photos of the Property</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: "/img/img8.png", title: "Premium Rooms", desc: "Private bedroom and bathroom with complimentary breakfast." },
              { img: "/img/img1.png", title: "Serene Rest", desc: "Cozy spaces with lush greenery views and modern comfort." },
              { img: "/img/img7.png", title: "Common Kitchen", desc: "Fully equipped shared kitchen available as an add-on." },
            ].map((card, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-border group hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={card.img} alt={`${card.title} - Green Field Apartments Mananthavady`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-8 space-y-2">
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="text-black/50 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action - Large Scale */}
      <section className="py-32 text-center container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Stay Simple. Stay Premium.</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/contact"
              className="bg-primary text-white px-12 py-4 rounded-xl font-bold text-lg hover:bg-secondary transition-all shadow-md active:scale-95"
            >
              Book Now
            </Link>
            <a
              href="tel:+919645404766"
              className="bg-white border-2 border-black text-black px-12 py-4 rounded-xl font-bold text-lg hover:bg-muted transition-all active:scale-95"
            >
              Call Us
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
