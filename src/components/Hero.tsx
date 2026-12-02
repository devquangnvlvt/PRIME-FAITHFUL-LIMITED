import React, { useState } from 'react';
import { ArrowRight, Smartphone } from 'lucide-react';
import { HERO_SHOWCASE_IMAGE, STUDIO_METRICS } from '../data/iosAppsData.ts';

interface HeroProps {
  lang: 'vi' | 'en';
  onChangeLang: (nextLang: 'vi' | 'en') => void;
  onExploreApps: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  onChangeLang,
  onExploreApps,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-slate-50 pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Utility Strip: Editorial Context + Language Segmented Control */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200/80">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
            <span className="font-semibold text-blue-700">Innovating The Future</span>
            <span aria-hidden="true">·</span>
            <span>
              {lang === 'vi'
                ? 'Nhà phát triển & phát hành ứng dụng iOS độc lập'
                : 'Independent iOS App Studio & Publisher'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-xs text-slate-500">Apple App Store</span>
          </div>

          <div
            role="group"
            aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Language selector'}
            className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('vi')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === 'vi'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tiếng Việt
            </button>
          </div>
        </div>

        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-5">
              <h1
                style={{
                  textWrap: 'balance',
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                }}
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.12] max-w-2xl"
              >
                {lang === 'vi'
                  ? 'Hệ sinh thái ứng dụng iOS thông minh cho công việc và đời sống'
                  : 'Intelligent iOS applications crafted for everyday productivity and privacy'}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {lang === 'vi'
                  ? 'Prime Faithful Limited trực tiếp nghiên cứu, phát triển và phát hành các ứng dụng iPhone, iPad và Apple Watch trên Apple App Store. Mọi sản phẩm được thiết kế xoay quanh AI xử lý trên thiết bị và chính sách bảo mật dữ liệu minh bạch.'
                  : 'Prime Faithful Limited designs, builds, and publishes proprietary apps for iPhone, iPad, and Apple Watch on the Apple App Store. Every product is engineered around on-device Apple intelligence and transparent user privacy.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 pt-1">
                <span>SwiftUI &amp; CoreML</span>
                <span aria-hidden="true">·</span>
                <span>iPhone, iPad &amp; Apple Watch</span>
                <span aria-hidden="true">·</span>
                <span>
                  {lang === 'vi'
                    ? 'Tuân thủ chuẩn App Privacy & ATT của Apple'
                    : 'Apple App Privacy & ATT Compliant'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreApps}
                type="button"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>{lang === 'vi' ? 'Khám phá các ứng dụng iOS' : 'Explore Our iOS Apps'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Studio Flagship Hardware Showcase */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-white">
              {!imgError ? (
                <img
                  src={HERO_SHOWCASE_IMAGE}
                  alt={
                    lang === 'vi'
                      ? 'Ứng dụng iOS PulseNote trên iPhone và iPad của Prime Faithful Limited'
                      : 'Prime Faithful Limited PulseNote iOS app running on iPhone and iPad'
                  }
                  onError={() => setImgError(true)}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 flex flex-col items-center justify-center p-8 text-center">
                  <Smartphone className="w-12 h-12 text-blue-700 mb-3" />
                  <div className="font-display text-lg font-bold text-slate-900">
                    Prime Faithful iOS Ecosystem
                  </div>
                  <p className="text-sm text-slate-600 mt-1 max-w-xs">
                    {lang === 'vi'
                      ? 'Bộ sưu tập ứng dụng iPhone, iPad & Apple Watch trên Apple App Store'
                      : 'Proprietary iPhone, iPad & Apple Watch apps on Apple App Store'}
                  </p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                <div>
                  <div className="text-xs font-medium text-blue-200 mb-1">
                    {lang === 'vi'
                      ? 'Hệ sinh thái sản phẩm tự phát triển'
                      : 'In-House iOS Product Portfolio'}
                  </div>
                  <div className="font-display text-lg font-semibold leading-snug">
                    LensCraft AI · PulseNote · AuraFlow · VaultGuard · SwiftCast
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_METRICS.map((metric, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums tracking-tight">
                {metric.value}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                {lang === 'vi' ? metric.labelVi : metric.labelEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
