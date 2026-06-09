import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orb Voice Assistant",
  description: "Simple voice orb assistant with static Q&A.",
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