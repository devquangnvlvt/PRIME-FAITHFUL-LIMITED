import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  lang: 'en' | 'vi';
  currentPage: 'home' | 'privacy';
  onNavigateHome: (sectionId?: string) => void;
  onNavigatePrivacy: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  currentPage,
  onNavigateHome,
  onNavigatePrivacy,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: string;
    labelVi: string;
    labelEn: string;
    action: () => void;
    isActive?: boolean;
  }[] = [
    {
      id: 'apps',
      labelVi: 'Ứng dụng iOS',
      labelEn: 'iOS Apps',
      action: () => onNavigateHome('apps'),
    },
    {
      id: 'about',
      labelVi: 'Về Studio',
      labelEn: 'Studio',
      action: () => onNavigateHome('about'),
    },
    {
      id: 'privacy',
      labelVi: 'Privacy Policy',
      labelEn: 'Privacy Policy',
      action: onNavigatePrivacy,
      isActive: currentPage === 'privacy',
    },
    {
      id: 'contact',
      labelVi: 'Hỗ trợ App',
      labelEn: 'Support',
      action: () => onNavigateHome('contact'),
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
        >
          Prime Faithful Limited
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.id === 'privacy' ? '/privacy' : `/#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                item.action();
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 decoration-blue-700/60 transition-colors whitespace-nowrap shrink-0 py-1 ${
                item.isActive ? 'text-blue-700 font-semibold underline decoration-blue-700' : ''
              }`}
            >
              {lang === 'vi' ? item.labelVi : item.labelEn}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigateHome('apps')}
            type="button"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {lang === 'vi' ? 'Khám phá App iOS' : 'Explore iOS Apps'}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            className="md:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-700 hover:text-slate-900 rounded-lg focus-visible:outline-2 focus-visible:outline-blue-700"
            aria-label={lang === 'vi' ? 'Mở menu điều hướng' : 'Toggle navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.id === 'privacy' ? '/privacy' : `/#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  item.action();
                }}
                className={`text-sm font-medium transition-colors py-2.5 px-2 rounded-lg ${
                  item.isActive ? 'text-blue-700 font-semibold bg-blue-50/70' : 'text-slate-700 hover:text-blue-700'
                }`}
              >
                {lang === 'vi' ? item.labelVi : item.labelEn}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-200">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome('apps');
              }}
              type="button"
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              {lang === 'vi' ? 'Khám phá App iOS' : 'Explore iOS Apps'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
