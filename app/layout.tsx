import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const highrise = localFont({
  variable: "--font-highrise",
  display: "swap",
  src: "./fonts/highrise/HighriseFont-Condensed-Demo.otf",
  weight: "400",
  style: "normal",
});

const degular = localFont({
  variable: "--font-degular",
  display: "swap",
  src: [
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-ThinItalic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-SemiboldItalic.otf",
      weight: "600",
      style: "italic",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-Black.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./fonts/degular/fonnts.com-DegularDemo-BlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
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
      className={`${highrise.variable} ${degular.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-irma-crema font-sans text-irma-verde">
        {children}
      </body>
    </html>
  );
}
