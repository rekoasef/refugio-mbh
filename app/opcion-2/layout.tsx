import type { Metadata, Viewport } from "next";
import { Bigelow_Rules } from "next/font/google";

const bigelow = Bigelow_Rules({
  variable: "--font-bigelow",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Refugio MBH · Casita de madera junto al Paraná",
  description:
    "Una casita de madera recuperada en una hectárea privada de eucaliptos, a 200 metros del Paraná. Pileta, quincho, fogón y gimnasio, solo para ustedes. El Paraíso, Ramallo.",
  robots: { index: false },
};

export const viewport: Viewport = {
  themeColor: "#1e261d",
};

export default function Opcion2Layout({ children }: LayoutProps<"/opcion-2">) {
  return <div className={`op2 ${bigelow.variable} min-h-screen bg-niebla font-body text-tinta`}>{children}</div>;
}
