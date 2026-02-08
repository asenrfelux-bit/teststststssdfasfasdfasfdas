import type { Metadata } from "next";
import { Fredoka, Great_Vibes } from "next/font/google"; // Importăm fonturi drăguțe
import "./globals.css";

// Font pentru text normal
const fredoka = Fredoka({ subsets: ["latin"], weight: ["400", "600"] });
// Font pentru titluri romantice
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: '--font-vibes' });

export const metadata: Metadata = {
  title: "O întrebare importantă...",
  description: "Pentru tine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className={`${fredoka.className} ${greatVibes.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}