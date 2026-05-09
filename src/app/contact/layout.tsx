import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description: "Ready to visit Wayanad? Contact us or book your stay at Green Field Apartments via WhatsApp. We are located in Mananthavady, Kerala.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
