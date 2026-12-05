import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Belinokos - Kost Tamansari",
  description: "Kost nyaman di Tamansari, Banyuwangi. Booking mudah, harga transparan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
