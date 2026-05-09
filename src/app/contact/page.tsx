"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, Calendar, User, Smartphone } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    checkIn: "",
    checkOut: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    const text = `*New Booking Inquiry - Green Field Apartments*%0A%0A` +
                 `*Name:* ${formData.name}%0A` +
                 `*Mobile:* ${formData.mobile}%0A` +
                 `*Check-in:* ${formData.checkIn}%0A` +
                 `*Check-out:* ${formData.checkOut}%0A` +
                 `*Message:* ${formData.message}`;
    
    const whatsappUrl = `https://wa.me/919645404766?text=${text}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
                  <MessageSquare size={14} /> Get In Touch
                </motion.div>
                
                <motion.h1 
                  variants={fadeInUp}
                  className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight"
                >
                  Book Your <br /> 
                  <span className="text-primary">Stay.</span>
                </motion.h1>
                
                <motion.p 
                  variants={fadeInUp}
                  className="text-lg text-black/50 max-w-md leading-relaxed"
                >
                  Ready for a serene getaway? Fill out the form and we'll connect with you on WhatsApp instantly.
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
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3904.3644485542!2d76.0125555!3d11.8093333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6016e7920703d%3A0xe63f45f945657065!2sGreen%20Field%20Apartments!5e0!3m2!1sen!2sin!4v1715166600000!5m2!1sen!2sin" 
                  className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            
            {/* Info Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="space-y-8">
                <h2 className="text-3xl font-bold tracking-tight">Our Details</h2>
                <div className="space-y-8">
                   <div className="flex gap-6">
                      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-border flex items-center justify-center text-primary shrink-0">
                        <MapPin size={24} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Address</h4>
                        <p className="text-black/50 leading-relaxed">
                          Opposite Hotel Manasaras, Erumatheruvu, <br />
                          Mananthavady, Wayanad, Kerala 670645
                        </p>
                      </div>
                   </div>
                   <div className="flex gap-6">
                      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-border flex items-center justify-center text-primary shrink-0">
                        <Phone size={24} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Call Us</h4>
                        <p className="text-xl font-bold">+91 96454 04766</p>
                      </div>
                   </div>
                   <div className="flex gap-6">
                      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-border flex items-center justify-center text-primary shrink-0">
                        <Mail size={24} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Email</h4>
                        <p className="text-black/50">info@greenfieldwayanad.com</p>
                      </div>
                   </div>
                </div>
              </div>

              <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/10">
                 <p className="text-sm font-bold text-primary mb-2 uppercase tracking-widest">Quick Tip</p>
                 <p className="text-black/50 leading-relaxed">
                    Once you submit the form, a WhatsApp window will open with all your details. Just hit send to reach us!
                 </p>
              </div>
            </motion.div>

            {/* Form Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 lg:p-16 rounded-[3rem] shadow-xl border border-border"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 px-2 flex items-center gap-2">
                       <User size={12} /> Full Name
                    </label>
                    <input 
                      required
                      name="name"
                      type="text" 
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name" 
                      className="w-full px-6 py-4 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all font-bold" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 px-2 flex items-center gap-2">
                       <Smartphone size={12} /> Mobile Number
                    </label>
                    <input 
                      required
                      name="mobile"
                      type="tel" 
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX" 
                      className="w-full px-6 py-4 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all font-bold" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 px-2 flex items-center gap-2">
                       <Calendar size={12} /> Check-in Date
                    </label>
                    <input 
                      required
                      name="checkIn"
                      type="date" 
                      value={formData.checkIn}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all font-bold" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 px-2 flex items-center gap-2">
                       <Calendar size={12} /> Check-out Date
                    </label>
                    <input 
                      required
                      name="checkOut"
                      type="date" 
                      value={formData.checkOut}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all font-bold" 
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 px-2">Message (Optional)</label>
                  <textarea 
                    name="message"
                    rows={4} 
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any special requests?" 
                    className="w-full px-6 py-4 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all resize-none font-bold"
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg hover:bg-secondary transition-all flex items-center justify-center gap-3 group shadow-lg shadow-primary/20">
                   Send on WhatsApp <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
