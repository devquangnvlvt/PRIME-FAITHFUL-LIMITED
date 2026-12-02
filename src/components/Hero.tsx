import React, { useState } from 'react';
import { ArrowRight, Smartphone } from 'lucide-react';
import {
  HERO_SECONDARY_IMAGE,
  HERO_SHOWCASE_IMAGE,
  IOS_APPS,
  STUDIO_METRICS,
} from '../data/iosAppsData.ts';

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

          {/* <div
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
          </div> */}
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
                  ? 'Hệ sinh thái ứng dụng sáng tạo OC, Avatar & Emoji trên iOS'
                  : 'Creative OC maker, anime avatar, and emoji apps built for iOS'}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {lang === 'vi'
                  ? 'Prime Faithful Limited trực tiếp thiết kế, lập trình và phát hành các ứng dụng đồ họa & sáng tạo nhân vật trên Apple App Store như Cat Emoji Maker, Anime Avatar: Couple Maker, Pony Avatar, FPE OC Maker và Emoji Maker — đi kèm chính sách quyền riêng tư minh bạch cho từng ứng dụng.'
                  : 'Prime Faithful Limited designs, builds, and publishes original character, avatar, and emoji creation apps on the Apple App Store—including Cat Emoji Maker, Anime Avatar: Couple Maker, Pony Avatar, FPE OC Maker, and Emoji Maker—backed by transparent per-app Privacy Policies.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 pt-1">
                <span>Graphics &amp; Design</span>
                <span aria-hidden="true">·</span>
                <span>iPhone &amp; iPad</span>
                <span aria-hidden="true">·</span>
                <span>
                  {lang === 'vi'
                    ? 'Tuân thủ App Privacy & ATT của Apple'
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

          {/* Right Column: Official App Store Screenshots Showcase */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col justify-between p-6">
              {!imgError ? (
                <div className="flex-1 flex items-center justify-center gap-4 sm:gap-6 overflow-hidden py-2">
                  <img
                    src={HERO_SHOWCASE_IMAGE}
                    alt="Anime Avatar: Couple Maker on iOS"
                    onError={() => setImgError(true)}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    className="h-56 sm:h-72 w-auto rounded-2xl border border-slate-200 shadow-md object-contain"
                  />
                  <img
                    src={HERO_SECONDARY_IMAGE}
                    alt="Cat Emoji Maker: Cute Emoji on iOS"
                    onError={() => setImgError(true)}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    className="h-56 sm:h-72 w-auto rounded-2xl border border-slate-200 shadow-md object-contain"
                  />
                </div>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 flex flex-col items-center justify-center p-8 text-center">
                  <Smartphone className="w-12 h-12 text-blue-700 mb-3" />
                  <div className="font-display text-lg font-bold text-slate-900">
                    Prime Faithful iOS Portfolio
                  </div>
                </div>
              )}

              {/* Bottom Strip with all 5 real App Icons */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-blue-700">
                    {lang === 'vi'
                      ? 'Phát hành bởi Prime Faithful Limited'
                      : 'Published by Prime Faithful Limited'}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {lang === 'vi'
                      ? '5 ứng dụng hiện có trên US App Store'
                      : '5 live titles on the Apple App Store'}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {IOS_APPS.map((app) => (
                    <img
                      key={app.id}
                      src={app.icon}
                      alt={app.name}
                      title={app.name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-lg border border-slate-200 object-cover"
                    />
                  ))}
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
