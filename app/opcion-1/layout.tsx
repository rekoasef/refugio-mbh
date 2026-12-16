import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Refugio MBH · Madera, monte y río",
  description:
    "Una casita de madera recuperada en una hectárea privada de eucaliptos, a 200 metros del Paraná. Pileta, quincho, fogón y gimnasio, solo para ustedes. El Paraíso, Ramallo.",
  robots: { index: false },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f0",
};

export default function Opcion1Layout({ children }: LayoutProps<"/opcion-1">) {
  return <div className="op1 min-h-screen bg-lino font-body text-tinta">{children}</div>;
}
