import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ATELIER FORM — Residence 04 Architectural Showcase",
  description: "Minimalist two-story architectural residence walkthrough in Nordic Brutalism, warm cedar, and cast concrete.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} font-sans antialiased`}>
      <body className="min-h-full bg-[#F3EFEA] text-[#181818] overflow-x-hidden selection:bg-[#181818] selection:text-[#F3EFEA]">
        {children}
      </body>
    </html>
  );
}
