import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://righttrackvetphysio.co.uk"),
  title: {
    default: "Right Track Vet Physio — Mobile Veterinary Physiotherapy across West, North, East & South Yorkshire",
    template: "%s | Right Track Vet Physio",
  },
  description: "Friendly and reliable mobile vet physio for dogs and horses across Yorkshire, using evidence-based techniques. Based in Halifax, West Yorkshire.",
  icons: { icon: "/images/logo.png" },
  openGraph: { images: ["/images/photo-1.webp"], type: "website", locale: "en_GB", siteName: "Right Track Vet Physio" },
};

export const viewport: Viewport = { themeColor: "#FAFAF7", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="font-sans">
        <noscript><style>{`.reveal{opacity:1!important;transform:none!important}`}</style></noscript>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
