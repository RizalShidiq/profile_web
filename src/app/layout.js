import { Spline_Sans } from "next/font/google";
import "./globals.css";

const splineSans = Spline_Sans({
  variable: "--font-spline-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rizal Nur Afifuddin Shidiq - Portfolio",
  description: "Portfolio of Rizal Nur Afifuddin Shidiq, a Senior Web Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${splineSans.variable} h-full antialiased`} style={{ scrollBehavior: 'smooth' }}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0f0f1e] text-white">
        <div className="bg-decoration decoration-1"></div>
        <div className="bg-decoration decoration-2"></div>
        <div className="bg-decoration decoration-3"></div>
        {children}
      </body>
    </html>
  );
}
