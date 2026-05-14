"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bed, Bath, Utensils, Coffee, ShieldCheck, Square, Info, Leaf } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function Apartments() {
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
                  <Leaf size={14} /> Lush Greenery View
                </motion.div>
                
                <motion.h1 
                  variants={fadeInUp}
                  className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight"
                >
                  Premium <br /> 
                  <span className="text-primary">Living.</span>
                </motion.h1>
                
                <motion.p 
                  variants={fadeInUp}
                  className="text-lg text-black/50 max-w-md leading-relaxed"
                >
                  Our standardized premium rooms offer a serene sanctuary surrounded by Wayanad's famous lush greenery.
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
                  src="/img/img5.png"
                  alt="Premium Room Interior with Nature View at Green Field Apartments Wayanad"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Main Room Showcase */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 gap-12">
            
            {/* The Standard Room Listing */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-border p-8 lg:p-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                
                {/* Images Container */}
                <div className="space-y-6">
                   <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg border border-border">
                      <Image src="/img/img8.png" alt="Comfortable Premium Bedroom at Green Field Apartments" fill className="object-cover" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">Private Bedroom</div>
                   </div>
                   <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg border border-border">
                      <Image src="/img/img2.png" alt="Clean Attached Bathroom at Green Field Apartments" fill className="object-cover" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">Attached Bathroom</div>
                   </div>
                </div>

                {/* Content Container */}
                <div className="space-y-10">
                  <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Premium Serviced Room</h2>
                    <p className="text-primary font-black text-3xl">₹1,200 <span className="text-black/30 text-sm font-bold uppercase tracking-widest">/ per night</span></p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      { icon: <Bed size={18} />, text: "Private Bedroom" },
                      { icon: <Bath size={18} />, text: "Attached Bathroom" },
                      { icon: <Coffee size={18} />, text: "Complimentary Breakfast" },
                      { icon: <Leaf size={18} />, text: "Greenery View" },
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-4 text-black/60 font-bold">
                        <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                          {feature.icon}
                        </div>
                        {feature.text}
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <Link href="/contact" className="inline-block bg-black text-white px-16 py-5 rounded-2xl font-bold text-lg hover:bg-primary transition-all shadow-md active:scale-95">
                      Book This Room
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Extra Kitchen Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-primary/5 rounded-[3rem] overflow-hidden border border-primary/10 p-8 lg:p-12"
            >
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="order-2 lg:order-1 space-y-8">
                     <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest bg-white px-4 py-2 rounded-full border border-primary/10">
                           <Utensils size={14} /> Optional Add-on
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Common Kitchen Access</h2>
                        <p className="text-black/50 text-lg leading-relaxed">
                           Need to cook your own meals? Gain full access to our well-equipped shared kitchen facility throughout your stay.
                        </p>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="text-4xl font-black text-primary">₹500</div>
                        <div className="text-sm font-bold uppercase tracking-widest text-black/30">Total <br /> Per Stay</div>
                     </div>
                  </div>
                  
                  <div className="order-1 lg:order-2 relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
                     <Image src="/img/img7.png" alt="Fully Equipped Common Kitchen at Green Field Apartments Wayanad" fill className="object-cover" />
                  </div>
               </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
