import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../shared/providers/ThemeProvider";
import { UIProvider } from "../providers/UIProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adruva RESTO",
  description: "Next-generation restaurant management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <body className="bg-bg text-text transition-colors duration-300">
        <ThemeProvider>
          <UIProvider>
            {children}
          </UIProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
