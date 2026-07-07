import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Juan Felipe Daza | Software Developer",
  description:
    "Portfolio tecnico de Juan Felipe Daza, software developer enfocado en backend, APIs, arquitectura, automatizacion, IA aplicada y sistemas financieros.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
