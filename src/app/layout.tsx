import type { Metadata } from "next";
import { Bebas_Neue, Syne } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mazin Ayoub | Print Broker • Graphic Designer • Web Developer",
  description:
    "Bold creative professional specializing in print brokerage, graphic design, and web development. Turning ideas into unforgettable visual experiences.",
  keywords: ["Mazin Ayoub", "Print Broker", "Graphic Designer", "Web Developer", "Creative Portfolio"],
  openGraph: {
    title: "Mazin Ayoub | Creative Professional",
    description: "Print Broker • Graphic Designer • Web Developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${bebasNeue.variable} ${syne.variable} noise-overlay antialiased`}
      >
        <LoadingScreen />
        <CustomCursor />
        <SmoothScroll>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
