import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google"; 
import { Poppins } from 'next/font/google'; 
import "./globals.css";
import { Providers } from "@/components/providers";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-poppins', 
});


export const metadata: Metadata = {
  title: "POS System",
  description: "Gestiona tu restaurante haciendo uso de esta aplicacion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={poppins.variable}> 
      <body
        className={`${poppins.variable} antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}