import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { useLanguage } from '../context/LanguageContext';

export function Layout({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FC] text-[#211B2C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#211B2C] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.skipToContent}
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
