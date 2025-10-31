import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Партфолио - Яцун Никита",
  description: "Яцун Никита Витальевич - Software Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
