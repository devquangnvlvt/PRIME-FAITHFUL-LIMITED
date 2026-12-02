import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, FileText, Printer, ShieldCheck, Trash2 } from 'lucide-react';
import { IOS_APPS, STUDIO_CONTACT } from '../data/iosAppsData.ts';

interface PrivacyPolicySectionProps {
  selectedAppId: string;
  onSelectAppId: (id: string) => void;
  onBackHome: () => void;
  onRequestDataDeletion: (appName: string) => void;
}

type PolicyDocTab = 'policy' | 'nutrition' | 'terms' | 'deletion';

export const PrivacyPolicySection: React.FC<PrivacyPolicySectionProps> = ({
  selectedAppId,
  onSelectAppId,
  onBackHome,
  onRequestDataDeletion,
}) => {
  const [activeDocTab, setActiveDocTab] = useState<PolicyDocTab>('policy');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const selectedApp =
    selectedAppId === 'studio'
      ? null
      : IOS_APPS.find((app) => app.id === selectedAppId) || null;

  const effectiveDate = selectedApp ? selectedApp.effectiveDate : '2026-03-01';
  const subjectName = selectedApp
    ? selectedApp.name
    : 'All Prime Faithful Limited iOS Applications';

  const handleCopyPolicyLink = async () => {
    const pathUrl =
      selectedAppId && selectedAppId !== 'studio'
        ? `/privacy?app=${selectedAppId}`
        : '/privacy';
    const url = `${window.location.origin}${pathUrl}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard fallback ignored if blocked in iframe
    }
    window.history.replaceState(null, '', pathUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2200);
  };

  const docTabs: { id: PolicyDocTab; label: string }[] = [
    { id: 'policy', label: 'Full Privacy Policy' },
    { id: 'terms', label: 'Terms & Subscriptions' },
  ];

  return (
    <section id="privacy" className="py-10 lg:py-16 bg-slate-50 border-b border-slate-200 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Page Breadcrumb */}
        <div className="mb-8 pb-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to iOS App Portfolio</span>
          </button>

          <div className="text-xs font-mono text-slate-500">
            primefaithful.com/privacy{selectedAppId !== 'studio' ? `?app=${selectedAppId}` : ''}
          </div>
        </div>

        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold text-blue-700 tracking-wide">
              iOS App Privacy &amp; Apple App Store Compliance
            </div>
            <h1
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900"
            >
              Transparent Privacy Policies &amp; App Store disclosures for every iOS app
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Select an iOS application below to review its dedicated Privacy Policy, Apple App Privacy Nutrition Label, terms of use, and data deletion instructions.
            </p>
          </div>

          {/* Copy Link + Print */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyPolicyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedUrl ? 'Link Copied' : 'Copy Policy URL'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* App Selector Row */}
        <div
          role="tablist"
          aria-label="Select app privacy policy"
          className="flex flex-wrap gap-2 p-1.5 rounded-xl mb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedAppId === 'studio'}
            onClick={() => onSelectAppId('studio')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              selectedAppId === 'studio'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Master Studio Policy
          </button>
        </div>

        {/* Main Policy Workspace Surface */}
        <div className="border border-slate-200 rounded-2xl bg-slate-50 overflow-hidden">
          {/* Document Meta Header */}
          <div className="bg-white px-6 sm:px-8 py-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-blue-700">{subjectName}</span>
                {selectedApp && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{selectedApp.bundleId}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  Effective: {effectiveDate}
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                {selectedApp
                  ? `Privacy Policy & App Store Disclosures — ${selectedApp.name}`
                  : 'Master iOS Privacy Policy — Prime Faithful Limited'}
              </h3>
            </div>

            {/* Sub-Tabs */}
            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto">
              {docTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDocTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    activeDocTab === tab.id
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Document Body */}
          <div className="p-6 sm:p-10 bg-white">
            {/* TAB 1: FULL PRIVACY POLICY */}
            {activeDocTab === 'policy' && (
              <div className="max-w-4xl space-y-8 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {/* Summary Callout */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Privacy Commitment Summary</span>
                  </div>
                  <p className="text-sm text-slate-800">
                    {selectedApp
                      ? selectedApp.privacySummary
                      : 'Prime Faithful Limited builds its iOS creative studios with local-first artwork storage. We do not require account sign-ups, never read your personal Photos library, and strictly honor Apple App Tracking Transparency (ATT) choices.'}
                  </p>
                </div>

                {/* Section 1 */}
                <div className="space-y-2.5">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    1. Scope &amp; Data Controller
                  </h4>
                  <p>
                    This Privacy Policy explains how {STUDIO_CONTACT.companyLegal} (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) handles information when you download and use{' '}
                    {selectedApp
                      ? `the ${selectedApp.name} iOS application (Bundle ID: ${selectedApp.bundleId}, App Store ID: ${selectedApp.trackId})`
                      : 'our iOS applications published on the Apple App Store'}
                    .
                  </p>
                </div>

                {/* Section 2 */}
                <div className="space-y-3">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    2. Information Processed &amp; iOS System Permissions
                  </h4>
                  {selectedApp ? (
                    <div className="space-y-3">
                      <p>
                        {selectedApp.name} requests only the iOS system permissions strictly required for user-initiated features:
                      </p>
                      <ul className="space-y-2 pl-5 list-disc">
                        {selectedApp.permissions.map((perm, idx) => (
                          <li key={idx}>
                            <span className="font-semibold text-slate-900">{perm.name}:</span>{' '}
                            {perm.usage}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <ul className="space-y-2 pl-5 list-disc">
                      <li>
                        <span className="font-semibold text-slate-900">
                          User-Created Artwork (OCs, Avatars, Emojis &amp; Stickers):
                        </span>{' '}
                        Rendered and stored locally on your iOS device, and exported to your Camera Roll only when you tap Save using Add-Only Photo Library permission.
                      </li>
                      <li>
                        <span className="font-semibold text-slate-900">
                          Crash Diagnostics &amp; Stability:
                        </span>{' '}
                        Anonymous crash stack traces, device model, and iOS version telemetry may be collected solely to diagnose software defects.
                      </li>
                      <li>
                        <span className="font-semibold text-slate-900">
                          App Store Purchase Entitlements:
                        </span>{' '}
                        Where optional in-app items exist via Apple StoreKit, we receive only anonymous Apple receipt tokens and never access your billing details.
                      </li>
                    </ul>
                  )}
                </div>

                {/* Section 3 */}
                <div className="space-y-2.5">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    3. App Tracking Transparency (ATT) &amp; Advertising Choices
                  </h4>
                  <p>
                    To keep our creative apps free to download on the App Store, certain titles may display ads served by certified partners such as Google AdMob. We strictly present Apple’s App Tracking Transparency (ATT) prompt so you choose whether to allow cross-app identifiers (IDFA). If you ask the app not to track, IDFA is never accessed.
                  </p>
                </div>

                {/* Section 4 */}
                <div className="space-y-3">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    4. Platform Services &amp; Third-Party SDKs
                  </h4>
                  {selectedApp ? (
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
                      {selectedApp.thirdPartySdks.map((sdk, i) => (
                        <div key={i} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="font-semibold text-slate-900 text-sm">{sdk.name}</div>
                            <div className="text-xs text-slate-600">{sdk.role}</div>
                          </div>
                          <a
                            href={sdk.policyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
                          >
                            Partner Policy
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>
                      We rely on Apple system frameworks (SwiftUI, UIKit, CoreGraphics, PhotoKit, StoreKit) alongside ATT-governed advertising and anonymized crash reporting services (Google AdMob / Firebase Crashlytics).
                    </p>
                  )}
                </div>

                {/* Section 5 */}
                <div className="space-y-2.5">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    5. Retention, Children’s Privacy (COPPA) &amp; User Rights (GDPR / CCPA)
                  </h4>
                  <p>
                    {selectedApp
                      ? selectedApp.dataRetention
                      : 'Local data remains on your device until deleted by you or upon app uninstallation. Our applications are not directed to children under 13 and we do not knowingly collect personal data from minors.'}
                  </p>
                  <p>
                    Under GDPR, CCPA, and applicable privacy laws, you retain full rights to access, export, rectify, or permanently erase any data associated with your usage at any time.
                  </p>
                </div>

                {/* Section 6 */}
                <div className="space-y-2.5 pt-4 border-t border-slate-200">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    6. Privacy &amp; DPO Contact
                  </h4>
                  <p>
                    For questions regarding this Privacy Policy or data rights requests for {subjectName}, please contact our Data Protection Desk:
                  </p>
                  <div className="text-sm font-mono text-slate-900 space-y-1">
                    <div>Email: {STUDIO_CONTACT.privacyEmail}</div>
                    <div>Support: {STUDIO_CONTACT.supportEmail}</div>
                    <div>Address: {STUDIO_CONTACT.address}</div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: APPLE APP PRIVACY NUTRITION LABEL */}
            {activeDocTab === 'nutrition' && (
              <div className="space-y-6">
                <div className="max-w-3xl space-y-2">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    Apple App Store Privacy Nutrition Label — {subjectName}
                  </h4>
                  <p className="text-sm text-slate-600">
                    Structured breakdown mirroring Apple App Store Connect Privacy Disclosures.
                  </p>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                        <th className="py-3.5 px-4 font-semibold">Data Category</th>
                        <th className="py-3.5 px-4 font-semibold">Collected</th>
                        <th className="py-3.5 px-4 font-semibold">Linked to You</th>
                        <th className="py-3.5 px-4 font-semibold">Used to Track</th>
                        <th className="py-3.5 px-4 font-semibold">Purpose &amp; Scope</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {(selectedApp
                        ? selectedApp.nutritionLabels
                        : IOS_APPS.flatMap((a) =>
                            a.nutritionLabels.map((n) => ({
                              ...n,
                              category: `${a.name}: ${n.category}`,
                            }))
                          )
                      ).map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 font-medium text-slate-900">
                            {row.category}
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700">
                            {row.collected ? 'Yes' : 'No'}
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700">
                            {row.linkedToUser ? 'Yes' : 'No'}
                          </td>
                          <td
                            className={`py-3.5 px-4 font-mono tabular-nums font-semibold ${
                              row.usedForTracking ? 'text-amber-700' : 'text-emerald-700'
                            }`}
                          >
                            {row.usedForTracking ? 'Yes (ATT)' : 'No'}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            <div className="font-medium text-slate-800">{row.purpose}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{row.dataPoints}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: TERMS & SUBSCRIPTIONS (EULA / STOREKIT 2) */}
            {activeDocTab === 'terms' && (
              <div className="max-w-4xl space-y-6 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                  <FileText className="w-4 h-4" />
                  <span>Terms of Use &amp; Apple In-App Subscription Disclosures</span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    1. End-User License Agreement (EULA)
                  </h4>
                  <p>
                    By downloading or using {subjectName}, you agree to these Terms of Use and Apple&apos;s Standard Licensed Application End User License Agreement (EULA).
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    2. Auto-Renewable Subscriptions &amp; Free Trials
                  </h4>
                  <ul className="space-y-2 pl-5 list-disc">
                    <li>
                      Payment is charged to your Apple ID account at confirmation of purchase.
                    </li>
                    <li>
                      Subscriptions automatically renew unless auto-renew is turned off at least 24 hours before the end of the current period.
                    </li>
                    <li>
                      Any unused portion of a free trial period is forfeited when a paid subscription is purchased.
                    </li>
                    <li>
                      You can manage or cancel subscriptions anytime in iPhone Settings → Apple ID → Subscriptions.
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    3. Refunds
                  </h4>
                  <p>
                    Because Apple processes all App Store billing directly, refund requests are handled by Apple at reportaproblem.apple.com.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 4: DATA DELETION GUIDE (APPLE GUIDELINE 5.1.1(v)) */}
            {activeDocTab === 'deletion' && (
              <div className="max-w-3xl space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <Trash2 className="w-4 h-4" />
                    <span>Account &amp; Data Deletion Controls (Apple Guideline 5.1.1(v))</span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    How to permanently delete your data in {subjectName}
                  </h4>
                </div>

                {selectedApp ? (
                  <ol className="space-y-3 border border-slate-200 rounded-xl bg-slate-50 p-5 list-decimal list-inside text-sm text-slate-700">
                    {selectedApp.deletionSteps.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
                    {IOS_APPS.map((app) => (
                      <div key={app.id} className="p-5 space-y-2">
                        <div className="font-display font-bold text-slate-900">{app.name}</div>
                        <ol className="space-y-1 list-decimal list-inside text-xs sm:text-sm text-slate-600">
                          {app.deletionSteps.map((st, idx) => (
                            <li key={idx}>{st}</li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onRequestDataDeletion(selectedApp ? selectedApp.name : 'All iOS Apps')
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Submit Data Deletion Request</span>
                  </button>

                  <span className="text-xs text-slate-500">
                    Or email {STUDIO_CONTACT.privacyEmail}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
