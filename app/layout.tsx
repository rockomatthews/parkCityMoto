import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Park City Dirt Bike Academy & Track",
  description:
    "Investor preview for a Park City dirt bike training, rental, and track-time facility.",
  openGraph: {
    title: "Park City Dirt Bike Academy & Track",
    description:
      "A training-first dirt bike facility concept for Park City: rentals, coaching, track time, camps, and investor-ready financials.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
