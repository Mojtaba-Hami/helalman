import React from "react";
import Header from "../components/Header";
import ClientLayout from "../components/ClientLayout";
import "./globals.css";

export const metadata = {
  title: "هلال احمر جمهوری اسلامی ایران",
  description: "سایت رسمی جمعیت هلال احمر جمهوری اسلامی ایران - در خدمت انسانیت",
  keywords: "هلال احمر، امداد، نجات، کمک های اولیه، ایران",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">  
      <body>                
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-red-50/30 to-gray-50">
          <Header />
          <ClientLayout>
            {children}
          </ClientLayout>
        </div>
      </body>
    </html>
  );
}