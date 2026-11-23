import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import ThemeProvider from './components/theme-provider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const themeInitScript = `(function(){try{var t=localStorage.getItem('gotam-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.classList.toggle('dark',t==='dark');}catch(e){}})();`;

export const metadata = {
  title: 'Gotam Dulhani — Software Engineer & AI Developer',
  description:
    'Portfolio of Gotam Dulhani — Software Engineer at Astrik, final-year CS student at FAST-NUCES, building full-stack and AI-powered applications.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900 dark:bg-neutral-950 dark:text-neutral-100`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
