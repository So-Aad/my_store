import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "./contexts/CartContext";

export const metadata: Metadata = {
  title: "Men's Store | Othman Shop",
  description: "Discover premium men's fashion: T‑shirts, jackets, pants and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
