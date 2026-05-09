"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  Mail, 
  Phone, 
  Globe
} from "lucide-react";

const footerLinks = {
  explore: [
    { name: "Home", href: "/" },
    { name: "Apartments", href: "/apartments" },
    { name: "Amenities", href: "/amenities" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { icon: <Globe size={16} />, href: "#" },
  ]
};

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-20">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-24 h-24">
                <Image 
                  src="/logo.png" 
                  alt="Green Field Apartments Logo" 
                  fill 
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-black tracking-tight">GREEN FIELD</span>
                <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Apartments</span>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              A sanctuary of peace in the heart of Wayanad. We provide premium serviced apartments that blend modern luxury with the soul of nature.
            </p>
            <div className="flex gap-3">
               {footerLinks.social.map((item, i) => (
                 <a key={i} href={item.href} className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:bg-primary hover:text-white transition-all">
                    {item.icon}
                 </a>
               ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/40 hover:text-white text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Get in Touch</h4>
            <div className="space-y-6">
               <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <Globe size={18} />
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed">
                    Opposite Hotel Manasaras, Erumatheruvu, <br />
                    Mananthavady, Wayanad, Kerala 670645
                  </p>
               </div>
               <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <Phone size={18} />
                  </div>
                  <span className="text-lg font-bold">+91 96454 04766</span>
               </div>
               <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <Mail size={18} />
                  </div>
                  <span className="text-white/40 text-sm truncate hover:text-white transition-colors">info@greenfieldwayanad.com</span>
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
            © 2026 Green Field Apartments. All rights reserved.
          </p>
          <div className="flex gap-8">
             <Link href="#" className="text-[10px] font-bold text-white/20 uppercase tracking-widest hover:text-white transition-colors">Privacy Policy</Link>
             <Link href="#" className="text-[10px] font-bold text-white/20 uppercase tracking-widest hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
