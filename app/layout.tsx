import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import { ChatAssistant } from '@/components/ChatAssistant';
import { CookieConsent } from '@/components/CookieConsent';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3009'),
  title: {
    default: 'Klinik am Dom | Ihre Exzellenz-Klinik im Herzen Kölns',
    template: '%s | Klinik am Dom Köln',
  },
  description: 'Exklusive Privatklinik am Kölner Dom. Spezialisten für Kardiologie, Zahnmedizin & Vorsorge. Modernste Diagnostik in erstklassigem Ambiente. Jetzt Termin online buchen.',
  keywords: [
    'Klinik am Dom', 'Privatklinik Köln', 'Ärztehaus Köln', 'Zahnarzt Köln Dom',
    'Kardiologe Köln center', 'Spitzenmedizin NRW', 'Gesundheitscheckup Köln',
    'Modernste Diagnose', 'Exzellenz Medizin'
  ],
  authors: [{ name: 'Klinik am Dom Team' }],
  creator: 'Klinik am Dom Digital',
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://klinikamdom.de',
    title: 'Klinik am Dom Köln | Ihre Gesundheit in besten Händen',
    description: 'Dr. med. & Kollegen im Herzen von Köln. Erleben Sie Spitzenmedizin direkt am Domkloster 4.',
    siteName: 'Klinik am Dom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Klinik am Dom | Spitzenmedizin',
    description: 'Deutschlands führende Privatklinik für Spitzenmedizin in Köln.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: 'Klinik am Dom',
  image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
  '@id': 'https://klinikamdom.de',
  url: 'https://klinikamdom.de',
  telephone: '+492211234567',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Domkloster 4',
    addressLocality: 'Köln',
    postalCode: '50667',
    addressCountry: 'DE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 50.9413,
    longitude: 6.9583,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Friday',
      opens: '08:00',
      closes: '15:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
      name: 'Notfallambulanz',
    }
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} bg-background text-on-surface antialiased selection:bg-primary selection:text-on-primary min-h-screen flex flex-col relative overflow-x-hidden`}>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
          <ChatAssistant />
          <CookieConsent />
        </SmoothScroll>
      </body>
    </html>
  );
}
