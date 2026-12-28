import type { Metadata, Viewport } from "next";
import { Gloock, Jost } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/refugio";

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

const title = "Refugio MBH · Casita de madera a unos 200 m del Paraná";
const description =
  "Una hectárea privada entre eucaliptos, con pileta, quincho, fogón y gimnasio. En Estrella Federal, barrio cerrado con guardia en El Paraíso, Ramallo.";

// The share image is app/opengraph-image.jpg (Next adds its tags)
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Refugio MBH", locale: "es_AR", type: "website" },
  twitter: { card: "summary_large_image", title, description },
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
