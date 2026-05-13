import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { MarketingShell } from "@/components/operator-shell";
import { LangProvider } from "@/lib/lang-context";
import { getMetadataBase } from "@/lib/site-url";

const qorperaSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-qorpera-sans",
  display: "swap",
});

const qorperaSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-qorpera-serif",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  icons: {
    icon: [
      { url: "/icon", sizes: "96x96", type: "image/png" },
      { url: "/qorpera-mark-dark.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon",
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: "Qorpera — AI that actually works inside your business",
    template: "%s | Qorpera",
  },
  description:
    "AI can do 85% of business operations tasks. It's doing 20%. The gap isn't intelligence — it's integration. Qorpera closes that gap.",
  openGraph: {
    type: "website",
    siteName: "Qorpera",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Qorpera" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  verification: {
    google: "Y3xDcwJLFZX_tiGiNyYBdK5dktauRSlvVlCGok0-yqs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${qorperaSans.variable} ${qorperaSerif.variable}`}>
      <body>
        <LangProvider>
          <MarketingShell>{children}</MarketingShell>
        </LangProvider>
      </body>
    </html>
  );
}
