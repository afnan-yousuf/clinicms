import { Geist, Geist_Mono } from "next/font/google";
import DashboardLayout from "@/app/components/DashboardLayout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ClinicMS - Clinic Management System",
  description: "Modern clinic management system for healthcare professionals",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <DashboardLayout>{children}</DashboardLayout>
      </body>
    </html>
  );
}