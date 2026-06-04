import { Inter } from "next/font/google";
import "./globals.css";
import NextAuthProvider from "../components/NextAuthProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "E-Aspirasi — Sistem Pengaduan Sarana Sekolah",
  description: "Platform digital untuk menyampaikan aspirasi dan pengaduan sarana sekolah secara cepat dan transparan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="antialiased">
        <NextAuthProvider>
          {children}
        </NextAuthProvider>
      </body>
    </html>
  );
}
