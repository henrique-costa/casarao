import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { MenuProvider } from "@/hooks/useMenuStore";
import { Sidebar } from "@/components/layout/Sidebar";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://antiquario.vercel.app"),
  title: "Antiquário — Escola de Degustação & Antiguidades",
  description:
    "Descubra o mundo das antiguidades e da degustação de vinhos. Aulas, workshops, eventos exclusivos e uma curadoria única de peças antigas.",
  robots: "index, follow",
  openGraph: {
    title: "Antiquário — Escola de Degustação & Antiguidades",
    description:
      "Descubra o mundo das antiguidades e da degustação de vinhos. Aulas, workshops, eventos exclusivos e uma curadoria única de peças antigas.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Antiquário — Escola de Degustação & Antiguidades",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Antiquário — Escola de Degustação & Antiguidades",
    description:
      "Descubra o mundo das antiguidades e da degustação de vinhos.",
    images: [
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1200&h=630&fit=crop",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Antiquário",
              url: "https://antiquario.vercel.app",
              logo: "https://antiquario.vercel.app/logo.png",
              description:
                "Escola de Degustação de Vinhos e Antiguidades",
              sameAs: [
                "https://instagram.com/antiquario",
                "https://facebook.com/antiquario",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        <MenuProvider>
          <Sidebar />
          <MenuOverlay />
          {children}
        </MenuProvider>
      </body>
    </html>
  );
}
