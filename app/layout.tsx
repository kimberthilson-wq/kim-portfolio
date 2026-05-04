import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kim Berthilsson — AI Systems Portfolio",
  description:
    "Portfolio of AI-native systems, desktop software and automation projects including Trion.",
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