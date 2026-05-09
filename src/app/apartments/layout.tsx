import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Rooms",
  description: "Explore our premium serviced rooms in Wayanad. Featuring private bathrooms, greenery views, and complimentary breakfast for just ₹1,200/night.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
