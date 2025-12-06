import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Header } from "../components/UI/header";
import "./globals.css";
import { siteConfig } from "../config/site.config";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: `%s - Greate Food`,
    default: "Greate Food",
  },
  description: siteConfig.homePage.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>
        <Header />
        <main className="pt-30 pb-15 w-[65vw] max-w-7xl mx-auto min-h-screen">
          {children}
        </main>
        <footer className="text-center text-(--light-color) bg-(--dark-color) fixed bottom-0 w-screen">
          <p>{siteConfig.homePage.description}</p>
        </footer>
      </body>
    </html>
  );
}
