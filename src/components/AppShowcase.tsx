import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Smartphone, Star } from 'lucide-react';
import { AppCategory, IOS_APPS, IosAppItem } from '../data/iosAppsData.ts';

interface AppShowcaseProps {
  lang: 'vi' | 'en';
  onSelectAppDetails: (app: IosAppItem) => void;
  onViewAppPrivacy: (appId: string) => void;
}

export const AppShowcase: React.FC<AppShowcaseProps> = ({
  lang,
  onSelectAppDetails,
  onViewAppPrivacy,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<AppCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories: { id: AppCategory; labelVi: string; labelEn: string }[] = [
    { id: 'all', labelVi: 'Tất cả (5)', labelEn: 'All Apps (5)' },
    { id: 'productivity', labelVi: 'Năng suất & AI', labelEn: 'Productivity' },
    { id: 'utilities', labelVi: 'Tiện ích & Bảo mật', labelEn: 'Utilities' },
    { id: 'lifestyle', labelVi: 'Sức khỏe & Âm thanh', labelEn: 'Lifestyle & Audio' },
  ];

  const visibleApps =
    categoryFilter === 'all'
      ? IOS_APPS
      : IOS_APPS.filter((app) => app.category === categoryFilter);

  return (
    <section id="apps" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-semibold text-blue-700 tracking-wide">
              {lang === 'vi'
                ? '01. Danh mục ứng dụng Apple App Store'
                : '01. Apple App Store Portfolio'}
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900"
            >
              {lang === 'vi'
                ? 'Các ứng dụng iOS do Prime Faithful phát triển và vận hành'
                : 'Proprietary iOS applications designed, built, and published by us'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'vi'
                ? 'Chọn từng ứng dụng để xem chi tiết tính năng trên iPhone, iPad, Apple Watch hoặc mở trực tiếp Chính sách quyền riêng tư (Privacy Policy) tương ứng.'
                : 'Inspect capabilities, iOS system permissions, and App Store Privacy Nutrition Labels for every product in our catalog.'}
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label={lang === 'vi' ? 'Lọc theo danh mục ứng dụng' : 'Filter apps by category'}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={categoryFilter === cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                type="button"
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === cat.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'vi' ? cat.labelVi : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleApps.map((app, index) => {
            const isFeaturedWide = categoryFilter === 'all' && index === 0;
            return (
              <article
                key={app.id}
                className={`group flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-colors hover:border-slate-300 ${
                  isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  {/* 4:3 Product Photo or Graceful Fallback */}
                  <div
                    className={`relative overflow-hidden bg-slate-100 border-b border-slate-200 ${
                      isFeaturedWide ? 'aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[4/3]'
                    }`}
                  >
                    {!failedImages[app.id] ? (
                      <img
                        src={app.image}
                        alt={`${app.name} — ${lang === 'vi' ? app.taglineVi : app.taglineEn}`}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [app.id]: true }))
                        }
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col items-center justify-center p-6 text-center">
                        <Smartphone className="w-10 h-10 text-blue-700 mb-2" />
                        <div className="font-display font-bold text-slate-900">{app.name}</div>
                        <div className="text-xs text-slate-600 font-mono mt-1">{app.bundleId}</div>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">
                        {lang === 'vi' ? app.categoryLabelVi : app.categoryLabelEn}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{app.minIos}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{app.version}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                          {app.name}
                        </h3>
                        <p className="text-sm font-medium text-slate-700 mt-1">
                          {lang === 'vi' ? app.taglineVi : app.taglineEn}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 tabular-nums">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span>{app.rating}</span>
                        </div>
                        <div className="text-xs text-slate-500 font-mono tabular-nums">
                          {app.downloads}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {lang === 'vi' ? app.descriptionVi : app.descriptionEn}
                    </p>

                    {/* Clean Unboxed Specs & Privacy Summary */}
                    <div className="pt-3 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">
                          {lang === 'vi' ? 'Thiết bị hỗ trợ' : 'Compatibility'}
                        </span>
                        <span className="font-medium text-slate-800">{app.devices}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">
                          {lang === 'vi' ? 'Công nghệ Apple' : 'Apple Stack'}
                        </span>
                        <span className="font-mono text-slate-700 truncate max-w-[230px]">
                          {app.frameworks.slice(0, 3).join(' · ')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Bundle ID</span>
                        <span className="font-mono text-slate-700 truncate max-w-[230px]">
                          {app.bundleId}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectAppDetails(app)}
                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>{lang === 'vi' ? 'Chi tiết ứng dụng' : 'App Details'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onViewAppPrivacy(app.id)}
                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-blue-700 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{lang === 'vi' ? 'Privacy Policy' : 'Privacy Policy'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
