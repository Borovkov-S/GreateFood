import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Header } from "../components/UI/header";
import "./globals.css";
import { siteConfig } from "../config/site.config";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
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
        <main className="pt-23 w-[65vw] max-w-[1240px] mx-auto h-screen flex flex-col justify-start items-center">
          {children}
        </main>
        <footer className="text-center bg-(--header-color) fixed bottom-0 w-screen">
          <p>{siteConfig.description}</p>
        </footer>
      </body>
    </html>
  );
}
