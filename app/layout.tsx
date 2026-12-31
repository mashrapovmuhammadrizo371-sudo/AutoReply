import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOFTAND — Zamonaviy ofis va uy mebellari",
  description: "LOFTAND: ofis va uy uchun zamonaviy mebellar, individual loyihalar va qulay yechimlar. Toshkent bo‘ylab yetkazib berish.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="uz"><body>{children}</body></html>);
}
