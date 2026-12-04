import "./globals.css";
import { Oswald, Source_Sans_3 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import { assets } from "@/lib/data";

const display = Oswald({ subsets: ["latin"], variable: "--font-oswald", weight: ["400", "500", "600"] });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-source", weight: ["400", "500", "600"] });

export const metadata = {
  title: {
    default: "Premium Beard Oil for Men | Stove & Barrel",
    template: "%s | Stove & Barrel",
  },
  description: "Shop premium beard oil for men, including hero scent Vanilla Embers. Soften coarse beards and get a conditioned feel. Free U.S. shipping on retail orders.",
  icons: { icon: assets.favicon },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body style={{ fontFamily: "var(--font-source), var(--font-body)", ["--font-display"]: "var(--font-oswald), var(--font-display)" }}>
        <CartProvider>
          <Header />
          <main id="MainContent">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
