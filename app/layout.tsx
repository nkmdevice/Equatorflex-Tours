import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Equatorflex Tours Travel & Tourism | Luxury South African Travel",
  description: "Premium travel, tourism, executive transportation, safaris and cultural experiences across South Africa.",
  keywords: "South Africa travel, luxury tourism, Johannesburg tours, safari packages, executive chauffeur",
  openGraph: {
    title: "Equatorflex Tours Travel & Tourism",
    description: "Premium luxury travel, tourism and executive transportation across South Africa.",
    type: "website",
    locale: "en_ZA",
    siteName: "Equatorflex Tours Travel & Tourism",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-[#0a0a0a] text-white">
        {children}
      </body>
    </html>
  );
}
