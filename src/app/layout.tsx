import type { Metadata } from "next";
import "./globals.css";
import { roboto } from "./font";
import Navbar from "../components/hearder/Navbar";



export const metadata: Metadata = {
  title: "antra",
  description: "antra architechure world",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} antialiased`}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
