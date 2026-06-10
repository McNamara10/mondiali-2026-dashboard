import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mondiali 2026 Dashboard",
  description: "Dashboard Next.js per calendario, statistiche e previsioni del Mondiale FIFA 2026"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
