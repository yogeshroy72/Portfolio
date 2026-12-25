import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yogesh Roy | Data Engineer & Solution Architect",
  description:
    "Portfolio of Yogesh Roy, a Data Engineer and Solution Architect specializing in Python, SQL, ETL, cloud data systems, and analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
