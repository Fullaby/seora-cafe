import type { Metadata } from "next";
import "./globals.css";
import "./extras.css";
import "./delivery.css";

export const metadata: Metadata = {
  title: "Seora Café | Mascot",
  description: "Specialty coffee, fresh sandwiches and sweet bites in Mascot."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
