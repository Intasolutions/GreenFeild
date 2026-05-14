import type { Metadata } from "next";
import { Inter, Outfit, Cinzel } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL('https://greenfieldwayanad.com'),
  title: {
    default: "Green Field Apartments | Premium Stay in Mananthavady, Wayanad",
    template: "%s | Green Field Apartments Wayanad"
  },
  description: "Experience premium boutique living at Green Field Apartments, Mananthavady, Wayanad. Private serviced rooms with lush greenery views, complimentary breakfast, and high-speed Wi-Fi. Book your serene Kerala getaway today.",
  keywords: [
    "Green Field Apartments Wayanad", 
    "Mananthavady Stay", 
    "Boutique Serviced Apartments Wayanad", 
    "Premium Rooms Mananthavady", 
    "Wayanad Tourism Accommodation", 
    "Best places to stay in Mananthavady",
    "Serviced Rooms Wayanad",
    "Budget Luxury Stay Wayanad"
  ],
  authors: [{ name: "Green Field Apartments" }],
  creator: "Green Field Apartments",
  publisher: "Green Field Apartments",
  alternates: {
    canonical: '/',
  },
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://greenfieldwayanad.com",
    title: "Green Field Apartments | Premium Stay in Wayanad",
    description: "Premium boutique living in the heart of Mananthavady, Wayanad. Private rooms with lush greenery views and modern amenities.",
    siteName: "Green Field Apartments",
    images: [
      {
        url: "/img/img1.png",
        width: 1200,
        height: 630,
        alt: "Green Field Apartments Wayanad - Exterior View",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Green Field Apartments | Premium Stay in Wayanad",
    description: "Premium boutique living in the heart of Mananthavady, Wayanad.",
    images: ["/img/img1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${cinzel.variable} ${inter.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
