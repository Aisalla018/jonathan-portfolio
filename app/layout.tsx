// src/app/layout.tsx
import Cursor from "./components/cursor";
import type { Metadata } from "next";
import { Oswald, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jonathan Aisalla — Desarrollador Web",
  description:
    "Ingeniero en Sistemas de Información. Desarrollo web, bases de datos y analítica con React, PHP, Laravel y Power BI.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${oswald.variable} ${mono.variable}`}>
      <body className="font-display">
        {children}
        <Cursor />
      </body>
    </html>
  );
}