import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/700.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL("https://righttrackvetphysio.co.uk"),
  title: { default: "Right Track Vet Physio — Mobile Veterinary Physiotherapy, Yorkshire", template: "%s | Right Track Vet Physio" },
  description: "Friendly, reliable mobile veterinary physiotherapy for dogs and horses across West, North, East & South Yorkshire. Based in Halifax.",
  openGraph: { images: ["/images/photo-1.webp"], type: "website", locale: "en_GB" },
};

export const viewport: Viewport = { themeColor: "#0B1613", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="font-sans">
        <Providers>
            <Header />
            <main>{children}</main>
            <Footer />
          </Providers>
      </body>
    </html>
  );
}
