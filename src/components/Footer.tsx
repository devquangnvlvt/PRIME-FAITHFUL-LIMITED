import React from 'react';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onSelectPrivacyApp: (appId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onSelectPrivacyApp,
}) => {
  return (
    <footer className="bg-slate-50 py-14 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200">
          {/* Brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-base font-bold text-slate-900 tracking-tight">
              Prime Faithful Limited
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Independent iOS application publisher on the Apple App Store. Committed to creative on-device experiences and transparent user privacy.
            </p>
            <div className="text-xs text-slate-500 font-mono">
              Innovating The Future on iOS
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-500">
            &copy; {new Date().getFullYear()} Prime Faithful Limited. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onSelectPrivacyApp('studio');
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('contact');
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
