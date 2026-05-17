import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wethu Mhlanga — Portfolio",
  description: "Personal portfolio of Wethu Mhlanga — Data Science & Economics student at Macalester College and freelance web developer.",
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
