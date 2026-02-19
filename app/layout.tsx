import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CNC-01 Industrial IoT Monitor",
  description: "Real-time machine health monitoring with AI-powered predictive maintenance",
  keywords: ["IoT", "Industrial", "CNC", "Monitoring", "Machine Learning", "Predictive Maintenance"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
