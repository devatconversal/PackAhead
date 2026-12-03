import type { Metadata } from "next";
import FeedbackWidget from "@/components/FeedbackWidget";
import { inter, plexSans } from "@/lib/fonts";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "PackAhead — Advancing circular cellulose film packaging with AI",
  description:
    "PackAhead uses artificial intelligence to speed up biological innovation and turn cellulose into a new generation of sustainable packaging films. A four year European research project.",
  // No title/description here: each page's own title and description are
  // used when it is shared. The image comes from app/opengraph-image.jpg.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plexSans.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;}`}</style>
        </noscript>
        {children}
        <FeedbackWidget />
      </body>
    </html>
  );
}
