import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ez qr Code",
  description: "QR CODE GENERATOR, WITHOUT LIMIT, EXPIRING OR WATERMARK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
