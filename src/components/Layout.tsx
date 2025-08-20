import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Info, Mail, Calendar } from 'lucide-react';
import Header from './header/Header';
import Logo from './Logo';
import AdPreferences from './AdPreferences';

interface LayoutProps {
  children: React.ReactNode;
  timelineFilters?: {
    availableCategories: string[];
    availableYears: string[];
    selectedCategories: Set<string>;
    selectedYears: Set<string>;
    toggleCategory: (category: string) => void;
    toggleYear: (year: string) => void;
    clearAllFilters: () => void;
    hasActiveFilters: boolean;
    filteredCount: number;
    totalCount: number;
  };
}

export default function Layout({ children, timelineFilters }: LayoutProps) {
  const [showAdPreferences, setShowAdPreferences] = useState(false);
  const location = useLocation();
  const isTimelinePage = location.pathname === '/';

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* extra padding-bottom per non far coprire il contenuto dal banner fisso */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-28 md:pb-12">
        {children}
      </main>

      <footer className="mt-16 border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          {/* griglia reattiva pulita */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* BRAND */}
            <div className="text-center sm:text-left">
              {/* logo compatto, niente tagline, niente -mt-3 */}
              <div className="mb-4 flex items-center justify-center sm:justify-start">
                <Logo compact hideTagline />
              </div>
              <p className="mx-auto max-w-md text-sm leading-6 text-gray-600 sm:mx-0">
                Your comprehensive energy information hub. We gather and organize
                energy news from across all sectors, delivering weekly insights that
                save you valuable research time.
              </p>
            </div>

            {/* QUICK LINKS */}
            <div className="text-center sm:text-left">
              <h3 className="mb-4 text-base font-semibold text-gray-800">Quick Links</h3>
              <ul className="mx-auto flex max-w-xs flex-col items-center gap-2 sm:mx-0 sm:items-start">
                <li>
                  <Link to="/" className="group inline-flex items-center text-sm text-gray-600 hover:text-electric">
                    <BookOpen className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Timeline
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="group inline-flex items-center text-sm text-gray-600 hover:text-electric">
                    <Info className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="group inline-flex items-center text-sm text-gray-600 hover:text-electric">
                    <Info className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="group inline-flex items-center text-sm text-gray-600 hover:text-electric">
                    <Calendar className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Newsletter
                  </Link>
                </li>
              </ul>
            </div>

            {/* CONTACT */}
            <div className="text-center sm:text-left">
              <h3 className="mb-4 text-base font-semibold text-gray-800">Contact</h3>
              <p className="text-sm text-gray-600">
                <a href="mailto:thecurrentsource.net@gmail.com" className="hover:text-electric">
                  thecurrentsource.net@gmail.com
                </a>
              </p>
            </div>

            {/* SOCIAL */}
            <div className="text-center sm:text-left">
              <h3 className="mb-4 text-base font-semibold text-gray-800">Connect</h3>
              <div className="flex items-center justify-center gap-4 sm:justify-start">
                  <Link
                    to="/about"
                    className="text-gray-600 hover:text-electric transition-colors text-xs"
                  >
                    About
                  </Link>
                  <span className="text-gray-300">|</span>
                  <Link
                    to="/privacy"
                    className="text-gray-600 hover:text-electric transition-colors text-xs"
                  >
                    Privacy
                  </Link>
                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@TheCurrentSource"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-600"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z"/>
                  </svg>
                </a>
                {/* TikTok */}
                <a
                  href="https://www.tiktok.com/@TheCurrentSource"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-black"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* BOTTOM LINE */}
          <div className="mt-10 border-t border-gray-200 pt-6">
            <p className="text-center text-xs text-gray-600">
              &copy; {new Date().getFullYear()} TheCurrentSource. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Permanent footer: visibile solo da md in su per evitare overlap su mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-electric-100 p-2 rounded-lg">
                <Mail className="h-4 w-4 text-electric" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 text-sm">TheCurrentSource</h4>
                <p className="text-gray-600 text-xs">Energy news hub</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="font-medium text-gray-800 text-sm">Connect</p>
                <div className="flex items-center gap-3 mt-1">
                  <a
                    href="mailto:thecurrentsource.net@gmail.com"
                    className="text-gray-600 hover:text-electric transition-colors text-xs"
                  >
                    thecurrentsource.net@gmail.com
                  </a>

                  {/* LinkedIn */}

                  {/* YouTube */}
                  <a
                    href="https://www.youtube.com/@TheCurrentSource"   // <-- inserisci il tuo URL
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-red-600 transition-colors"
                    aria-label="YouTube"
                    title="YouTube"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z"/>
                    </svg>
                  </a>

                  {/* TikTok */}
                  <a
                    href="https://www.tiktok.com/@TheCurrentSource"     // <-- inserisci il tuo URL
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-black transition-colors"
                    aria-label="TikTok"
                    title="TikTok"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"/>
                    </svg>
                  </a>
                </div>
              </div>

              <Link
                to="/pricing"
                className="bg-electric text-white px-4 py-2 rounded-lg hover:bg-electric-600 transition-colors text-sm font-medium flex items-center gap-2"
              >
                <Mail className="h-4 w-4" />
                Subscribe Free
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ⬇️ AdPreferences resta DENTRO al wrapper principale */}
      <AdPreferences
        isOpen={showAdPreferences}
        onClose={() => setShowAdPreferences(false)}
      />
    </div>
  );
}