"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Wifi, Car, Coffee, ShieldCheck, 
  Wind, Utensils, Zap, Sparkles, Leaf
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const amenities = [
  { icon: <Coffee size={32} />, title: "Complimentary Breakfast", desc: "Enjoy a fresh and delicious breakfast every morning of your stay." },
  { icon: <Leaf size={32} />, title: "Greenery View", desc: "Wake up to serene views of Wayanad's lush greenery from your window." },
  { icon: <Wifi size={32} />, title: "High-Speed Wi-Fi", desc: "Stay connected with fiber-optic internet in every room." },
  { icon: <Utensils size={32} />, title: "Common Kitchen", desc: "Access to a shared kitchen facility for a nominal fee of ₹500 per stay." },
  { icon: <Car size={32} />, title: "Secure Parking", desc: "Dedicated on-site parking spaces with 24/7 surveillance." },
  { icon: <ShieldCheck size={32} />, title: "24/7 Security", desc: "Your safety is our priority with professional security staff." },
  { icon: <Wind size={32} />, title: "Air Conditioning", desc: "Maintain your perfect climate with modern cooling units." },
];

export default function Amenities() {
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
                  <Sparkles size={14} /> Luxury Amenities
                </motion.div>
                
                <motion.h1 
                  variants={fadeInUp}
                  className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight"
                >
                  Premium <br /> 
                  <span className="text-primary">Services.</span>
                </motion.h1>
                
                <motion.p 
                  variants={fadeInUp}
                  className="text-lg text-black/50 max-w-md leading-relaxed"
                >
                  We provide a wide range of premium services, including complimentary breakfast and a shared kitchen, to ensure your stay is comfortable.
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
                  src="/img/img6.png"
                  alt="Premium Amenities and Greenery Views at Green Field Apartments"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {amenities.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-border group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 text-center"
              >
                <div className="text-primary mb-6 flex justify-center group-hover:scale-110 transition-transform duration-500">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 tracking-tight">{item.title}</h3>
                <p className="text-black/40 text-sm leading-relaxed font-medium">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
