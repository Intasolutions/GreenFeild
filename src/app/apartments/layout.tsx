import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Serviced Rooms & Rates",
  description: "Explore our premium serviced rooms in Mananthavady, Wayanad. Private suites with attached bathrooms, lush greenery views, and complimentary breakfast starting at ₹1,200/night.",
  alternates: {
    canonical: '/apartments',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
