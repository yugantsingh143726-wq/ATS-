import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";
import MobileBottomNav from "../components/MobileBottomNav";
import WhatsAppButton from "../components/WhatsAppButton";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";
const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "ATS — All Terrain Stay | Riverside Café & Stay, Katagla, Kasol",
    template: "%s | ATS — All Terrain Stay",
  },
  description:
    "ATS (All Terrain Stay) is a riverside café and stay in Katagla, Kasol, Parvati Valley, Himachal Pradesh.",
  openGraph: {
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
};


export const viewport = {
  themeColor: "#070b10",
  viewportFit: "cover",
  colorScheme: "dark",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
         <Chatbot />
        <MobileBottomNav />
      </body>
    </html>
  );
}