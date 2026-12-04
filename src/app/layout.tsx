import type { Metadata } from "next";
import { Cormorant_Garamond, Open_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ATELIER FORM — Residence 04 Architectural Showcase",
  description:
    "Minimalist two-story architectural residence walkthrough in Nordic Brutalism, warm cedar, and cast concrete.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${openSans.variable} font-sans antialiased`}
    >
      <body className="min-h-full bg-[#F3EFEA] text-[#181818] overflow-x-hidden selection:bg-[#181818] selection:text-[#F3EFEA]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
