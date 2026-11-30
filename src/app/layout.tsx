import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { CLINIC_INFO } from "@/data/clinicData";

export const metadata: Metadata = {
  title: {
    default: "Aurevia Health & Wellness | Premium Private Clinic & Diagnostics",
    template: "%s | Aurevia Health & Wellness",
  },
  description: "Aurevia Health & Wellness is a fictional premier medical clinic showcasing exceptional human-centered healthcare, bespoke diagnostics, and renowned specialists. Concept project by Smritora Digital Agency.",
  keywords: [
    "Aurevia Health",
    "Private Clinic London",
    "Executive Health Screening",
    "Private GP",
    "Dermatology",
    "Women's Health",
    "Paediatrics",
    "Longevity Medicine",
    "Smritora Showcase",
  ],
  authors: [{ name: "Smritora Digital Agency" }],
  creator: "Smritora Digital Agency",
  metadataBase: new URL("https://aurevia-clinic.demo"),
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://aurevia-clinic.demo",
    title: "Aurevia Health & Wellness | Premium Private Clinic & Diagnostics",
    description: "Experience a higher standard of outpatient medicine, comprehensive diagnostic suites, and compassionate specialist consultations.",
    siteName: "Aurevia Health & Wellness",
    images: [
      {
        url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Aurevia Health & Wellness Clinic Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurevia Health & Wellness | Premium Clinic Demo",
    description: "Premium healthcare web experience designed for Smritora showcase.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#76594B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": CLINIC_INFO.name,
    "image": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    "telephone": CLINIC_INFO.phone,
    "email": CLINIC_INFO.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "142 Kensington High Street, Suite 400",
      "addressLocality": "London",
      "postalCode": "W8 7RL",
      "addressCountry": "GB"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:30",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday"],
        "opens": "08:30",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday"],
        "opens": "09:00",
        "closes": "16:00"
      }
    ],
    "medicalSpecialty": [
      "PrimaryCare",
      "Dermatology",
      "Pediatrics",
      "Gynecologic",
      "PreventiveMedicine"
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F5F0E8] text-[#292C29] selection:bg-[#B58B70] selection:text-white">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
