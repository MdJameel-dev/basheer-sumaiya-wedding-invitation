import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Basheer Ahamed & Sumaiya Banu | Nikah Invitation",
  description: "Together with our families, we invite you to celebrate our Nikah on 3 January 2027 in Thanjavur.",
  openGraph: {
    title: "Basheer Ahamed & Sumaiya Banu",
    description: "A day of love, duas and new beginnings. 03 January 2027 · Thanjavur",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
