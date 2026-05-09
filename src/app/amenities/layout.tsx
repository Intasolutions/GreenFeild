import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amenities",
  description: "Luxury amenities at Green Field Apartments: High-speed Wi-Fi, secure parking, 24/7 security, and a common kitchen for your convenience.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
