import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mujeres Benacantil",
  description: "Crear para sanar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />

        <main
          className="contenido-principal"
          style={{
            width: "100%",
            flex: 1,
            maxWidth: "1200px",
            margin: "0 auto",   
            borderRadius: "16px",
            background: "white",         
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
