import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { TripProvider } from "@/context/TripContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "TripPlanner | AI Screenshot-to-Itinerary Engine",
  description:
    "Turn saved travel screenshots and trip ideas into map-optimized, day-by-day itineraries in seconds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-[#0F172A] selection:bg-[#E6EFF4] selection:text-[#0F172A]">
        <TripProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </TripProvider>
      </body>
    </html>
  );
}
