import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import "./ruta.css";

const overpass = Overpass({ variable: "--font-overpass", subsets: ["latin"], weight: "variable" });

export const metadata: Metadata = {
  title: "Refugio MBH · Propuesta B · Ruta",
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#1d1f1e" };

export default function RutaLayout({ children }: { children: React.ReactNode }) {
  return <div className={`ruta ${overpass.variable}`}>{children}</div>;
}
