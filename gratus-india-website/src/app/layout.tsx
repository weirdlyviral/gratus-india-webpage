import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { client, queries } from "@/lib/sanity";
import { SiteSettings } from "@/types";

export const revalidate = 60;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export async function generateMetadata(): Promise<Metadata> {
  const siteSettings: SiteSettings = await client.fetch(queries.siteSettings);
  
  return {
    title: siteSettings?.siteTitle || "Gratus India - Premium Tech Accessories",
    description: "Premium tech accessories designed for the modern lifestyle. Quality products at affordable prices.",
  };
}

export const viewport = "width=device-width, initial-scale=1.0";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteSettings: SiteSettings = await client.fetch(queries.siteSettings);

  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="min-h-screen flex flex-col">
          <Navbar siteSettings={siteSettings} />
          <main className="flex-1">{children}</main>
          <Footer siteSettings={siteSettings} />
        </div>
      </body>
    </html>
  );
}
