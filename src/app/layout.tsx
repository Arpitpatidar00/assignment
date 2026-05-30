import type { Metadata } from "next";
import { Archivo, Chivo_Mono, Roboto } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700"],
});

const chivoMono = Chivo_Mono({
  subsets: ["latin"],
  variable: "--font-chivo-mono",
  weight: ["400", "500"],
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "N7 Banking — The New Foundation of Modern Banking",
  description:
    "We drive innovation and growth, provide seamless customer experience and operational excellence. Core Banking CB7, Digital Banking N7, Open Banking solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${chivoMono.variable} ${roboto.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
