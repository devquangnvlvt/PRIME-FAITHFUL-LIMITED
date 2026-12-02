import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { AppCategory, IOS_APPS, IosAppItem } from '../data/iosAppsData.ts';

interface AppShowcaseProps {
  onSelectAppDetails: (app: IosAppItem) => void;
  onViewAppPrivacy: (appId: string) => void;
}

export const AppShowcase: React.FC<AppShowcaseProps> = ({
  onSelectAppDetails,
  onViewAppPrivacy,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<AppCategory>('all');

  const categories: { id: AppCategory; label: string }[] = [
    { id: 'all', label: 'All Apps (5)' },
    { id: 'avatar', label: 'OC & Avatar Makers' },
    { id: 'emoji', label: 'Emoji & Sticker Makers' },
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
              01. Apple App Store Portfolio
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900"
            >
              Proprietary iOS applications designed, built, and published by us
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore all five creative OC maker, anime avatar, and custom emoji apps published by Prime Faithful Limited on the Apple App Store, along with their dedicated Privacy Policies.
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter apps by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={categoryFilter === cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                type="button"
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${categoryFilter === cat.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                {cat.label}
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
                className={`group flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-colors hover:border-slate-300 ${isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
              >
                <div>
                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">
                        {app.categoryLabel}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <img
                          src={app.icon}
                          alt={`${app.name} icon`}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-xl border border-slate-200 object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                            {app.name}
                          </h3>
                          <p className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5">
                            {app.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 tabular-nums">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span>{app.rating}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {app.description}
                    </p>

                    {/* Clean Unboxed Specs */}
                    <div className="pt-3 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Compatibility</span>
                        <span className="font-medium text-slate-800">{app.devices}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">App ID</span>
                        <span className="font-mono text-slate-700 tabular-nums">
                          id{app.trackId}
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
                <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectAppDetails(app)}
                    className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>App Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onViewAppPrivacy(app.id)}
                    className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-xs font-semibold text-blue-700 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Privacy Policy</span>
                  </button>

                  <a
                    href={app.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View on Apple App Store"
                    className="inline-flex items-center justify-center gap-1 px-3 py-2.5 min-h-[42px] text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>App Store</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
