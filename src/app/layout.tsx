import type { Metadata } from "next";
import { Exo } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "FreshCart E-commerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${exo.variable} h-full antialiased`}
    >
      <body className={`${exo.className} min-h-full flex flex-col bg-gray-50 text-gray-900`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
