import React, { useEffect } from 'react';
import { Check, ExternalLink, Lock, ShieldCheck, Star, X } from 'lucide-react';
import { IosAppItem } from '../data/iosAppsData.ts';

interface AppDetailModalProps {
  app: IosAppItem | null;
  lang: 'vi' | 'en';
  onClose: () => void;
  onViewPrivacy: (appId: string) => void;
  onRequestSupport: (appName: string) => void;
}

export const AppDetailModal: React.FC<AppDetailModalProps> = ({
  app,
  lang,
  onClose,
  onViewPrivacy,
  onRequestSupport,
}) => {
  useEffect(() => {
    if (!app) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [app, onClose]);

  if (!app) return null;

  const features = lang === 'vi' ? app.featuresVi : app.featuresEn;
  const permissions = lang === 'vi' ? app.permissionsVi : app.permissionsEn;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={app.icon}
              alt={`${app.name} icon`}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-xl border border-slate-200 object-cover shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs text-slate-500 font-mono truncate">
                {app.bundleId} · {app.version} · {app.minIos}
              </div>
              <h3 id="app-modal-title" className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate">
                {app.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'vi' ? 'Đóng cửa sổ' : 'Close dialog'}
            className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Top Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-5 rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100 flex items-center justify-center p-3">
              <img
                src={app.image}
                alt={app.name}
                referrerPolicy="no-referrer"
                className="h-full w-auto rounded-lg object-contain"
              />
            </div>

            <div className="sm:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                <span className="font-semibold text-blue-700">
                  {lang === 'vi' ? app.categoryLabelVi : app.categoryLabelEn}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-slate-900 tabular-nums">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  {app.rating}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{app.reviewCount}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'vi' ? app.pricingVi : app.pricingEn}</span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {lang === 'vi' ? app.descriptionVi : app.descriptionEn}
              </p>

              <div className="text-xs text-slate-500 font-mono">
                {app.frameworks.join(' · ')}
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h4 className="font-display text-base font-bold text-slate-900">
              {lang === 'vi' ? 'Tính năng nổi bật trên iOS' : 'Core iOS Capabilities'}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* iOS System Permissions Breakdown */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h4 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-700" />
              <span>
                {lang === 'vi'
                  ? 'Quyền hệ thống iOS được yêu cầu'
                  : 'Requested iOS System Permissions'}
              </span>
            </h4>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
              {permissions.map((perm, idx) => (
                <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {perm.name}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        ·{' '}
                        {perm.required
                          ? lang === 'vi'
                            ? 'Bắt buộc cho tính năng chính'
                            : 'Required for core feature'
                          : lang === 'vi'
                          ? 'Tùy chọn'
                          : 'Optional'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{perm.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy Highlight */}
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 space-y-1.5">
            <div className="text-xs font-semibold text-blue-800">
              {lang === 'vi' ? 'Cam kết bảo mật của ứng dụng' : 'App Privacy Commitment'}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {lang === 'vi' ? app.privacySummaryVi : app.privacySummaryEn}
            </p>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewPrivacy(app.id);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {lang === 'vi'
                    ? `Xem Privacy Policy của ${app.name}`
                    : `Read ${app.name} Privacy Policy`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestSupport(app.name);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                {lang === 'vi' ? 'Báo lỗi / Hỗ trợ App' : 'App Support'}
              </button>
            </div>

            <a
              href={app.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
            >
              <span>App Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
