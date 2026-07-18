import type { Metadata, Viewport } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Negotiation Simulator",
  description:
    "Explore how the next several moves in a negotiation may unfold before deciding what to say now.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f4f3ee",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
