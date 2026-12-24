import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Manrope, Plus_Jakarta_Sans, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Providers from "./providers";
import RegionalTranslate from "@/components/ui/RegionalTranslate";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  variable: "--font-roboto-condensed",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Acmevoice - Enterprise Voice AI Solutions",
  description: "Transform customer engagement with AI-powered voice agents at 1/10th the cost of human agents.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${jakarta.variable} ${robotoCondensed.variable} font-sans antialiased`} suppressHydrationWarning>
        <Providers>
          {children}
          <RegionalTranslate />
        </Providers>
      </body>
    </html>
  );
}
