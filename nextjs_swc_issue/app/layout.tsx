import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SWC Double Minification Test",
  description: "Test case for SWC double minification issue",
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
