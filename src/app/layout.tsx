import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getFavorites } from "@/api";
import FavoritesProvider from "@/components/FavoritesProvider";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kasa",
  description: "Location de logements entre particuliers",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { data: favorites } = await getFavorites();

  return (
    <html lang="fr" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#content"
          className="rounded-card bg-main-red focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:not-sr-only focus:px-4 focus:py-2 sr-only text-white"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="content" className="flex flex-1 flex-col">
          <FavoritesProvider
            accountIds={favorites?.map((property) => property.id)}
          >
            {children}
          </FavoritesProvider>
        </main>
        <Footer />
      </body>
    </html>
  );
}
