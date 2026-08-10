import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AQUATIC Nature Pvt. Ltd. | Integrated Rural & Agri Development Platform",
  description: "AQUATIC Nature Private Limited — Delivering comprehensive solutions in sustainable agriculture, aquaculture, bio-inputs, consultancy (AQUACONS), student training (AQUATIC AgriX), food processing (Mahima ALF), and rural development.",
  keywords: ["AQUATIC Nature", "AQUACONS", "AQUATIC AgriX", "Mahima ALF Enterprises", "AQUATIC AquaCare", "Sustainable Agriculture", "Aquaculture", "Bio Inputs", "Rural Development", "Bhopal"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="font-sans min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
