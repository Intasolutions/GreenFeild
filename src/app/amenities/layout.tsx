import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amenities & Services",
  description: "Discover the premium amenities at Green Field Apartments Wayanad. Complimentary breakfast, high-speed Wi-Fi, common kitchen access, secure parking, and 24/7 security.",
  alternates: {
    canonical: '/amenities',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
