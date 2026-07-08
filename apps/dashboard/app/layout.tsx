import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fortress Dashboard",
  description: "UI-only dashboard built with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
