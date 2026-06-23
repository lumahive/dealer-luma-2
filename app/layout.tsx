import type { Metadata } from "next";
import { Montserrat, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luma Space Auto - Premium Family Car Dealer",
  description:
    "Dealer mobil lokal terpercaya untuk kebutuhan keluarga Indonesia. Pilihan mobil nyaman, elegan, dan siap membantu perjalanan harian Anda.",
  keywords: "dealer mobil, mobil keluarga, Toyota Avanza, Mitsubishi Xpander, Toyota Innova, Suzuki Ertiga, Honda Mobilio",
  openGraph: {
    title: "Luma Space Auto - Premium Family Car Dealer",
    description: "Dealer mobil lokal terpercaya untuk kebutuhan keluarga Indonesia.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${montserrat.variable} ${playfairDisplay.variable} ${inter.variable}`}
    >
      <head>
        {/* Material Symbols Outlined icon font — loaded via React 19 link hoisting */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          precedence="default"
        />
      </head>
      <body className="bg-surface antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
