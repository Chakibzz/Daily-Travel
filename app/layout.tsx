import type { Metadata } from "next";
import { Montserrat, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CurrencyProvider } from "@/components/currency-context";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const beVietnam = Be_Vietnam_Pro({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-be-vietnam" });

export const metadata: Metadata = {
  title: "DreamLand Travel",
  description: "DreamLand Travel",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${beVietnam.variable}`}>
      <body className="min-h-screen bg-[#f9f9ff] text-[#181c23]">
        <CurrencyProvider>
          <Navbar />
          <main className="pt-20">{children}</main>
          <WhatsAppButton />
          <Footer />
        </CurrencyProvider>
      </body>
    </html>
  );
}
