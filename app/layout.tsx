import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

// 1. Configure Premium Typography
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  display: 'swap',
});

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap',
});

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"], 
  variable: "--font-cormorant",
  display: 'swap',
});

// 2. SEO & Metadata
export const metadata: Metadata = {
  title: "Velvet Brew Café | Every Cup Tells a Story",
  description: "Experience luxury coffee culture, handcrafted beverages, and artisan desserts.",
};

// 3. Root Layout Structure
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Inject the CSS variables for the fonts into the HTML tag
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${cormorant.variable} scroll-smooth`}>
      {/* Apply the dark coffee background globally to prevent white flashes 
        during page transitions, and enable antialiasing for crisp text.
      */}
      <body className="bg-coffee-900 text-cream font-inter antialiased overflow-x-hidden selection:bg-warmOrange selection:text-coffee-900">
        {children}
      </body>
    </html>
  );
}
