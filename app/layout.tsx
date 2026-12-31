import { EB_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "./navbar";
import { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--garamond",
});

 
export const metadata: Metadata = {
  title: 'Orrnate Systems',
  description: 'Industrial controls and automation consulting and services.',
  metadataBase: new URL('https://orrnatesystems.com'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={garamond.variable}>
        <Navbar />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}