import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meraj Uddin & Urooj Fatima | Wedding Invitation",
  description: "A wedding invitation for Meraj and Urooj.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
