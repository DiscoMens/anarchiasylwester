import type { Metadata } from "next";
import { Poppins, Pixelify_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Snow from "@/components/Snow";
import "./globals.css";

const pixel = Pixelify_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], variable: "--font-pixel" });
const body = Poppins({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Anarchia.gg – Event Sylwestrowy",
  description: "Event sylwestrowy na Anarchia SMP – wygraj rangi VIP, SVIP i GVIP!",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${pixel.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <Snow />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
