import { type Metadata } from "next";
import "@/app/globals.css";
import React from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Navbar from "@/components/Navbar";
import RevealObserver from "@/components/RevealObserver";
import Footer from "./(home)/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  title: "Pranit Patil - Software Engineer",
  description:
    "Pranit Patil is a software engineer in Mumbai with 3+ years shipping production systems, the last 2 embedded with enterprise clients like Tata Motors. Full stack, systems work and applied AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en" className={GeistMono.variable}>
      <head>
        <GoogleAnalytics gaId="G-326KGTZH86" />
      </head>
      <body className={`${GeistSans.className} bg-paper text-ink`}>
        <div aria-hidden className="scroll-progress" />
        <Navbar />
        {children}
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
