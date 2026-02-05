import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Orbitron, Outfit } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yousra Fourati | Portfolio RPG",
  description: "Portfolio personnel — Full-Stack Software Engineer. Compétences, projets et contact dans une direction artistique inspirée du jeu vidéo.",
  openGraph: {
    title: "Yousra Fourati | Portfolio RPG",
    description: "Portfolio Full-Stack — Compétences, projets, contact.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${outfit.variable}`}>
      <body className="font-body bg-background text-foreground flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
