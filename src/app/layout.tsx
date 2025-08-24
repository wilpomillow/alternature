import type { Metadata } from "next";
import { Geist, Geist_Mono, Mohave } from "next/font/google";
import "./globals.css";
import { ReactNode } from "react";
import { FavouritesProvider } from "@/hooks/useFavourites";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const mohave = Mohave({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Include the weights you want
  display: "swap",
  variable: "--font-mohave",
});

export const metadata: Metadata = {
title: "Alternature | Small Swaps, Lasting Impact",
description: "Discover greener product alternatives.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
return (
<html lang="en">
<body className={`${mohave.variable} ${geistSans.variable} ${geistMono.variable}`}>
<FavouritesProvider>
{children}
</FavouritesProvider>
</body>
</html>
);
}