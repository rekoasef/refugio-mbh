import type { Metadata, Viewport } from "next";
import { Gloock, Jost } from "next/font/google";
import "./globals.css";

const gloock = Gloock({
  variable: "--font-gloock",
  subsets: ["latin"],
  weight: "400",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Refugio MBH · Casita de madera a 200 m del Paraná",
  description:
    "Una casita de madera recuperada en una hectárea privada entre eucaliptos, con pileta, quincho, fogón y gimnasio. En El Paraíso, Ramallo, a 200 metros del río Paraná.",
};

export const viewport: Viewport = {
  themeColor: "#0f1a14",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // data-scroll-behavior: Next turns the CSS smooth scroll off while it changes
  // route; without it, the page being opened glides down to its own footer.
  return (
    <html lang="es-AR" data-scroll-behavior="smooth" className={`${gloock.variable} ${jost.variable}`}>
      <body className="min-h-screen bg-bosque-900 font-body text-crema antialiased">
        {children}
      </body>
    </html>
  );
}
