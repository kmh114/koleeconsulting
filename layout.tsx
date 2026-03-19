import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KO & LEE CONSULTING ENGINEERING, LLC",
  description:
    "Transportation safety consulting focused on safety assessment and treatment evaluation.",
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
