import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: "Book your premium stay at Green Field Apartments, Mananthavady, Wayanad. Contact us for inquiries or instant bookings via WhatsApp.",
  alternates: {
    canonical: '/contact',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
