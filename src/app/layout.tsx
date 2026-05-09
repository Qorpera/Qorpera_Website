import type { Metadata, Viewport } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import { MarketingShell } from "@/components/operator-shell";
import { LangProvider } from "@/lib/lang-context";
import { getMetadataBase } from "@/lib/site-url";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-dm-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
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
      { url: "/qorpera-mark-dark.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
      { url: "/qorpera-mark-light.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
    ],
    shortcut: "/qorpera-mark-dark.svg",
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
    <html lang="en" className={`${dmSans.variable} ${newsreader.variable}`}>
      <body>
        <LangProvider>
          <MarketingShell>{children}</MarketingShell>
        </LangProvider>
      </body>
    </html>
  );
}
