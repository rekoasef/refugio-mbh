import type { Metadata, Viewport } from "next";
import { Archivo, Caprasimo } from "next/font/google";
import "./folleto.css";

const caprasimo = Caprasimo({ variable: "--font-caprasimo", subsets: ["latin"], weight: "400" });
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Refugio MBH · Propuesta A · Folleto",
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#0c4a3c" };

export default function FolletoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`folleto ${caprasimo.variable} ${archivo.variable}`}>{children}</div>
  );
}
