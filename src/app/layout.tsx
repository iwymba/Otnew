import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { brand } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — Hotel Channel Manager for Booking.com, Agoda & Expedia`,
    template: `%s · ${brand.name}`,
  },
  description:
    "Manage rates, availability and reservations for Booking.com, Agoda, Expedia and 400+ channels from one platform. Real-time sync, mobile apps for iOS & Android, and custom white-label plans.",
  keywords: [
    "channel manager",
    "hotel channel manager",
    "Booking.com channel manager",
    "Agoda",
    "Expedia",
    "hotel software",
    "OTA sync",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
