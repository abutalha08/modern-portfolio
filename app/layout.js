import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Md. Abu Talha Taufique | Full Stack Web Developer",
  description: "Premium single-page portfolio of Md. Abu Talha Taufique.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} antialiased`}>
      <body className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary/30 selection:text-primary">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
