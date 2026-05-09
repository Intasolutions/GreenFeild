import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Take a visual tour of Green Field Apartments. See our premium rooms, lush greenery views, and modern interiors in Wayanad.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
