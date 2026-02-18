import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "WealthFlow",
  description: "Modern financial dashboard with real-time portfolio tracking",
};

import Providers from "@/components/Providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
