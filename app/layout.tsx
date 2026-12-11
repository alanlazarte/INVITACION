import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nuestra Graduación · Mary Linda & Eder Luis",
  description: "Una invitación especial a la graduación de Mary Linda y Eder Luis Verduguez Zerda.",
  applicationName: "Nuestra Graduación",
  openGraph: {
    title: "Nuestra Graduación · Mary Linda & Eder Luis",
    description: "21 de diciembre de 2026 · Cochabamba, Bolivia",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A121B",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
