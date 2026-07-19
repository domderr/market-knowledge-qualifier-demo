import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Market Knowledge Qualifier Demo",
  description: "Query statistically qualified market knowledge.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

