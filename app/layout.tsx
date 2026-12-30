import { EB_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "./navbar";

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--garamond",
});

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
      </body>
    </html>
  );
}