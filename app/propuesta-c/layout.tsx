import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refugio MBH · Propuesta C · La demo, una vuelta más",
  robots: { index: false },
};

export default function PropuestaCLayout({ children }: { children: React.ReactNode }) {
  return children;
}
