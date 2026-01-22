import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tarun Shokeen | Full-Stack Software Developer",
  description: "Full-Stack Software Developer Portfolio - 2+ years experience with React, Remix, Node.js, TypeScript, PostgreSQL. Based in Toronto, Ontario.",
  keywords: "full stack developer, software engineer, React, Remix, TypeScript, Node.js, PostgreSQL, Firebase, Toronto developer",
  authors: [{ name: "Tarun Shokeen" }],
  openGraph: {
    title: "Tarun Shokeen | Full-Stack Software Developer",
    description: "Full-Stack Software Developer Portfolio - Tarun Shokeen",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${inter.className} antialiased bg-gray-900 text-white`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
