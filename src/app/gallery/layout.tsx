import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Property Gallery",
  description: "View real photos of Green Field Apartments in Mananthavady, Wayanad. See our premium rooms, common spaces, and the surrounding lush greenery.",
  alternates: {
    canonical: '/gallery',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
