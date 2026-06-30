import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "IRMA® — Más Burbujas, Menos Drama",
  description:
    "Llegó la gaseosa hecha a la medida de tus contradicciones. Bebida gaseosa sin alcohol, sin octógonos, sin azúcar agregada, sin calorías. Endulzada naturalmente.",
  openGraph: {
    title: "IRMA® — Más Burbujas, Menos Drama",
    description:
      "Llegó la gaseosa hecha a la medida de tus contradicciones. Bebida gaseosa sin alcohol, sin octógonos, sin azúcar agregada, sin calorías. Endulzada naturalmente.",
    images: ["/assets/hero-composicion.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${anton.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-irma-crema font-sans text-irma-verde">
        {children}
      </body>
    </html>
  );
}
