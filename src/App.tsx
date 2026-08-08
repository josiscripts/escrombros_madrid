/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Language, Theme, CookiePreferences } from './types';
import { HeaderBar } from './components/HeaderBar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { OwnerInfoSection } from './components/OwnerInfoSection';
import { ContactFormSection } from './components/ContactFormSection';
import { BlogSection } from './components/BlogSection';
import { FooterSection } from './components/FooterSection';
import { CookieBanner } from './components/CookieBanner';
import { QuoteEstimatorModal } from './components/QuoteEstimatorModal';
import { LegalModals } from './components/LegalModals';

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [theme, setTheme] = useState<Theme>('light');
  
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
    decided: false,
  });

  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [blogModalOpen, setBlogModalOpen] = useState<boolean>(false);
  const [legalType, setLegalType] = useState<'privacy' | 'legal' | 'cookies' | null>(null);

  // Fetch initial preferences from backend database
  useEffect(() => {
    fetch('/api/preferences')
      .then((res) => res.json())
      .then((data) => {
        if (data.theme) {
          setTheme(data.theme);
          if (data.theme === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
        if (data.language) setLang(data.language);
        if (data.cookies) setCookiePrefs(data.cookies);
      })
      .catch((err) => console.log('Backend pref fetch note:', err));
  }, []);

  // Save updated preferences to backend database
  const savePreferencesToBackend = async (
    updatedTheme: Theme,
    updatedLang: Language,
    updatedCookies: CookiePreferences
  ) => {
    try {
      await fetch('/api/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme: updatedTheme,
          language: updatedLang,
          cookies: updatedCookies,
        }),
      });
    } catch (e) {
      console.error('Failed to save preferences to backend:', e);
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    savePreferencesToBackend(nextTheme, lang, cookiePrefs);
  };

  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    savePreferencesToBackend(theme, newLang, cookiePrefs);
  };

  const handleSaveCookiePreferences = (newCookies: CookiePreferences) => {
    setCookiePrefs(newCookies);
    savePreferencesToBackend(theme, lang, newCookies);
  };

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen font-sans ${theme === 'dark' ? 'dark bg-[#121614] text-[#E2E8F0]' : 'bg-[#F8F9FA] text-[#212529]'} transition-colors duration-300`}>
      
      {/* 1. Header Bar (#16C416 Top Bar & #1E5128 Nav) */}
      <HeaderBar
        lang={lang}
        setLang={handleSetLang}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenContact={scrollToContact}
        onOpenBlog={() => setBlogModalOpen(true)}
        onOpenQuote={() => setQuoteModalOpen(true)}
      />

      {/* Main Content */}
      <main>
        {/* 2. Hero Section with Madrid truck night background */}
        <HeroSection
          lang={lang}
          onOpenQuote={() => setQuoteModalOpen(true)}
          onOpenContact={scrollToContact}
        />

        {/* 3. Core Services Section ("Descubre Nuestros servicios") */}
        <ServicesSection
          lang={lang}
          onOpenContact={scrollToContact}
          onOpenQuote={() => setQuoteModalOpen(true)}
        />

        {/* 4. Owner Info Section (Ramón direct contact, numbers & emails) */}
        <OwnerInfoSection lang={lang} />

        {/* 5. Contact Form Section ("Formulario de contacto") */}
        <ContactFormSection
          lang={lang}
          onOpenPrivacy={() => setLegalType('privacy')}
        />

        {/* Blog / Tip Articles Section */}
        <BlogSection
          lang={lang}
          isOpenModal={blogModalOpen}
          onCloseModal={() => setBlogModalOpen(false)}
        />
      </main>

      {/* 6. Footer Section */}
      <FooterSection
        lang={lang}
        onOpenPrivacy={() => setLegalType('privacy')}
        onOpenLegal={() => setLegalType('legal')}
        onOpenCookies={() => setLegalType('cookies')}
        onOpenBlog={() => setBlogModalOpen(true)}
      />

      {/* Floating Cookie Compliance Banner */}
      <CookieBanner
        lang={lang}
        onOpenCookiesModal={() => setLegalType('cookies')}
        onSavePreferences={handleSaveCookiePreferences}
        initialPrefs={cookiePrefs}
      />

      {/* Interactive Express Quote Estimator Calculator Modal */}
      <QuoteEstimatorModal
        lang={lang}
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />

      {/* Legal & Privacy Policy Modals */}
      <LegalModals
        activeType={legalType}
        onClose={() => setLegalType(null)}
        lang={lang}
      />

    </div>
  );
}
