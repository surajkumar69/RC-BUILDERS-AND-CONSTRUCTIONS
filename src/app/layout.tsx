import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "RC BUILDERS AND CONSTRUCTIONS | Quality, Trust and Peace of Mind — Budwel, Hyderabad",
  description:
    "RC Builders and Constructions, led by Founder & MD Shabad Raju (B.Tech – Civil Engineer), delivers residential & commercial construction, architectural planning, structural design, Vasthu consultation, and turnkey packages in Budwel, Rajendranagar, Hyderabad.",
  keywords: [
    "RC Builders and Constructions",
    "Builders in Budwel Hyderabad",
    "Construction Company Rajendranagar",
    "Shabad Raju Civil Engineer",
    "Turnkey House Construction Hyderabad",
    "Vasthu Consultation Budwel",
    "Architectural Plans Hyderabad",
  ],
  openGraph: {
    title: "RC BUILDERS AND CONSTRUCTIONS | Quality, Trust and Peace of Mind",
    description:
      "Premium Residential & Commercial Construction, Architectural Planning, Structural Design & Turnkey Packages in Hyderabad.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-[#1E293B] selection:bg-[#E30613] selection:text-white">
        {children}
      </body>
    </html>
  );
}
