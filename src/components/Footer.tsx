import React from 'react';
import { IOS_APPS } from '../data/iosAppsData.ts';

interface FooterProps {
  lang: 'vi' | 'en';
  onChangeLang: (lang: 'vi' | 'en') => void;
  onNavigateHome: (sectionId?: string) => void;
  onSelectPrivacyApp: (appId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onChangeLang,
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
              {lang === 'vi'
                ? 'Studio phát triển và phát hành ứng dụng iOS trên Apple App Store. Cam kết mang lại trải nghiệm sáng tạo trên thiết bị cùng sự minh bạch tuyệt đối về quyền riêng tư.'
                : 'Independent iOS application publisher on the Apple App Store. Committed to creative on-device experiences and transparent user privacy.'}
            </p>
            <div className="text-xs text-slate-500 font-mono">
              Innovating The Future on iOS
            </div>
          </div>

          {/* Our iOS Apps */}
          {/* <div className="md:col-span-3 space-y-3">
            <div className="font-semibold text-slate-900 text-xs">
              {lang === 'vi' ? 'Ứng dụng iOS' : 'iOS Applications'}
            </div>
            <ul className="space-y-2">
              {IOS_APPS.map((app) => (
                <li key={app.id}>
                  <a
                    href="/#apps"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('apps');
                    }}
                    className="hover:text-blue-700 transition-colors"
                  >
                    {app.name}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Privacy Policies */}
          {/* <div className="md:col-span-4 space-y-3">
            <div className="font-semibold text-slate-900 text-xs">
              {lang === 'vi' ? 'Chính sách bảo mật theo App' : 'App Privacy Policies'}
            </div>
            <ul className="space-y-2">
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPrivacyApp('studio');
                  }}
                  className="hover:text-blue-700 transition-colors text-left"
                >
                  {lang === 'vi' ? 'Chính sách bảo mật chung (Studio)' : 'Master Studio Privacy Policy'}
                </a>
              </li>
              {IOS_APPS.map((app) => (
                <li key={app.id}>
                  <a
                    href={`/privacy?app=${app.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPrivacyApp(app.id);
                    }}
                    className="hover:text-blue-700 transition-colors text-left"
                  >
                    {app.name} — Privacy Policy
                  </a>
                </li>
              ))}
            </ul>
          </div> */}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-500">
            &copy; {new Date().getFullYear()} Prime Faithful Limited.{' '}
            {lang === 'vi' ? 'Bảo lưu mọi quyền.' : 'All rights reserved.'}
          </div>

          <div className="flex items-center gap-4">
            {/* <button
              type="button"
              onClick={() => onChangeLang(lang === 'vi' ? 'en' : 'vi')}
              className="text-slate-700 hover:text-blue-700 font-semibold transition-colors"
            >
              {lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
            </button> */}
            <span aria-hidden="true">·</span>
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
              {lang === 'vi' ? 'Hỗ trợ' : 'Support'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
