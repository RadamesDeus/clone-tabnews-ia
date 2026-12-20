import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clone TabNews IA",
  description: "TabNews em construção",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
