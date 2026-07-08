import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CustomCursor from "@/components/interactions/CustomCursor";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import { BrandGradientDef } from "@/components/brand/BrandMark";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://racakstudio.com.br"),
  title: {
    default: "Racak Studio — Design e webdesign que fazem seu negócio vender mais",
    template: "%s — Racak Studio",
  },
  description:
    "Estúdio de design estratégico e webdesign, parceiro de infoprodutores, marcas e empresas. Identidade visual, criativos, sites e páginas pensados para converter.",
  keywords: ["design estratégico", "webdesign", "identidade visual", "landing page", "infoprodutores", "Racak Studio"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Racak Studio",
    title: "Racak Studio — Design e webdesign que fazem seu negócio vender mais",
    description:
      "Estúdio parceiro de design estratégico e webdesign. Entrega consistente, prazo previsível e foco em resultado.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${instrument.variable}`}>
      <body>
        <BrandGradientDef />
        <CustomCursor />
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
