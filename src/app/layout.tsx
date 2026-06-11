import type { Metadata } from "next";
import { Inter, League_Spartan } from "next/font/google";
import "./globals.css";

// Body/secondaire font: Inter (Eduface huisstijl, niet Roboto)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Koppen/primaire font: League Spartan (Eduface huisstijl)
const spartan = League_Spartan({
  variable: "--font-spartan",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Eduface Distribution Framework",
  description: "Marketing strategie en projectmanagement voor Eduface",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${inter.variable} ${spartan.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-tprimary">{children}</body>
    </html>
  );
}
