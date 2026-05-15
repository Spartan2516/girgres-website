import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Girgres | Surfaces. Style. Elegance.",
  description: "Premium porcelain tiles, pavers, slabs, and quartz surfaces. Explore the Girgres collection.",
  keywords: "porcelain tiles, pavers, slabs, quartz, flooring, surfaces, Girgres",
  metadataBase: new URL('https://girgres.com'),
  openGraph: {
    title: 'Girgres | Surfaces. Style. Elegance.',
    description: 'Premium porcelain tiles, pavers, slabs, and quartz surfaces. Explore the Girgres collection.',
    url: 'https://girgres.com',
    siteName: 'Girgres',
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
