import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';
import ThemeProvider from './components/theme-provider';
import SmoothScroll from './components/smooth-scroll';
import Cursor from './components/cursor';
import PortfolioChat from './components/portfolio-chat';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-display',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

const themeInitScript = `(function(){try{var t=localStorage.getItem('gotam-theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.classList.toggle('dark',t==='dark');}catch(e){}})();`;

export const metadata = {
  metadataBase: new URL('https://gotamdulhani.vercel.app'),
  title: {
    default: 'Gotam Dulhani — Software Engineer & AI Developer',
    template: '%s — Gotam Dulhani',
  },
  description:
    'Portfolio of Gotam Dulhani — Software Engineer at Astrik and final-year Computer Science student at FAST-NUCES. Building AI-powered products and full-stack platforms.',
  keywords: [
    'Gotam Dulhani',
    'Software Engineer',
    'AI Developer',
    'Full-Stack Developer',
    'FAST-NUCES',
    'React',
    'Next.js',
    'LangGraph',
    'RAG',
    'Karachi',
    'Pakistan',
  ],
  authors: [{ name: 'Gotam Dulhani', url: 'https://gotamdulhani.vercel.app' }],
  creator: 'Gotam Dulhani',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gotamdulhani.vercel.app',
    siteName: 'Gotam Dulhani',
    title: 'Gotam Dulhani — Software Engineer & AI Developer',
    description:
      'Software Engineer at Astrik, final-year CS at FAST-NUCES. Building AI-powered products and full-stack platforms.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gotam Dulhani — Software Engineer & AI Developer',
    description:
      'Software Engineer at Astrik, final-year CS at FAST-NUCES. Building AI-powered products and full-stack platforms.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f1ea' },
    { media: '(prefers-color-scheme: dark)', color: '#090908' },
  ],
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Gotam Dulhani',
  url: 'https://gotamdulhani.vercel.app',
  image: 'https://gotamdulhani.vercel.app/Gotam.jpeg',
  jobTitle: 'Software Engineer',
  description:
    'Software Engineer at Astrik and final-year Computer Science student at FAST-NUCES, building AI-powered products and full-stack platforms.',
  email: 'mailto:gotamdulhani272@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Karachi',
    addressRegion: 'Sindh',
    addressCountry: 'PK',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'Astrik',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'FAST-NUCES, Karachi',
  },
  sameAs: [
    'https://github.com/Gotam-Dulhani',
    'https://www.linkedin.com/in/gotam-dulhani-47b35b289',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} bg-bg font-sans text-ink antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider>
          <SmoothScroll />
          <Cursor />
          {children}
          <PortfolioChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
