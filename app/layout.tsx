
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sparko | Homework, handled.",
  description:
    "Your AI-powered homework assistant for maths, English and science.",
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
