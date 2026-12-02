import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, FileText, Printer, ShieldCheck, Trash2 } from 'lucide-react';
import { IOS_APPS, STUDIO_CONTACT } from '../data/iosAppsData.ts';

interface PrivacyPolicySectionProps {
  lang: 'vi' | 'en';
  selectedAppId: string;
  onSelectAppId: (id: string) => void;
  onBackHome: () => void;
  onRequestDataDeletion: (appName: string) => void;
}

type PolicyDocTab = 'policy' | 'nutrition' | 'terms' | 'deletion';

export const PrivacyPolicySection: React.FC<PrivacyPolicySectionProps> = ({
  lang,
  selectedAppId,
  onSelectAppId,
  onBackHome,
  onRequestDataDeletion,
}) => {
  const [activeDocTab, setActiveDocTab] = useState<PolicyDocTab>('policy');
  const [policyLang, setPolicyLang] = useState<'vi' | 'en'>(lang);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    setPolicyLang(lang);
  }, [lang]);

  const selectedApp =
    selectedAppId === 'studio'
      ? null
      : IOS_APPS.find((app) => app.id === selectedAppId) || null;

  const isVi = policyLang === 'vi';
  const effectiveDate = selectedApp ? selectedApp.effectiveDate : '2026-03-01';
  const subjectName = selectedApp
    ? selectedApp.name
    : isVi
    ? 'Toàn bộ ứng dụng iOS của Prime Faithful Limited'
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

  const docTabs: { id: PolicyDocTab; labelVi: string; labelEn: string }[] = [
    { id: 'policy', labelVi: 'Privacy Policy đầy đủ', labelEn: 'Full Privacy Policy' },
    { id: 'nutrition', labelVi: 'Nhãn App Privacy', labelEn: 'App Privacy Label' },
    { id: 'terms', labelVi: 'Điều khoản & Gói cước', labelEn: 'Terms & Subscriptions' },
    { id: 'deletion', labelVi: 'Hướng dẫn xóa dữ liệu', labelEn: 'Data Deletion Guide' },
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
            <span>{lang === 'vi' ? 'Quay lại trang giới thiệu ứng dụng' : 'Back to iOS App Portfolio'}</span>
          </button>

          <div className="text-xs font-mono text-slate-500">
            primefaithful.com/privacy{selectedAppId !== 'studio' ? `?app=${selectedAppId}` : ''}
          </div>
        </div>

        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold text-blue-700 tracking-wide">
              {lang === 'vi'
                ? 'Trung tâm Chính sách bảo mật & Tuân thủ Apple App Store'
                : 'iOS App Privacy & Apple App Store Compliance'}
            </div>
            <h1
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900"
            >
              {lang === 'vi'
                ? 'Chính sách quyền riêng tư (Privacy Policy) cho từng ứng dụng iOS'
                : 'Transparent Privacy Policies & App Store disclosures for every iOS app'}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'vi'
                ? 'Chọn ứng dụng iOS bên dưới để xem toàn văn Privacy Policy, nhãn dữ liệu Apple App Privacy, điều khoản sử dụng và quy trình xóa dữ liệu người dùng.'
                : 'Select an iOS application below to review its dedicated Privacy Policy, Apple App Privacy Nutrition Label, terms of use, and data deletion instructions.'}
            </p>
          </div>

          {/* Independent Policy Document Language Switcher + Copy Link */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={lang === 'vi' ? 'Ngôn ngữ văn bản pháp lý' : 'Policy document language'}
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setPolicyLang('vi')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  policyLang === 'vi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bản Tiếng Việt
              </button>
              <button
                type="button"
                onClick={() => setPolicyLang('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  policyLang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English (App Store)
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyPolicyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>
                {copiedUrl
                  ? lang === 'vi'
                    ? 'Đã sao chép liên kết'
                    : 'Link Copied'
                  : lang === 'vi'
                  ? 'Sao chép URL Policy'
                  : 'Copy Policy URL'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'vi' ? 'In / Lưu PDF' : 'Print / PDF'}</span>
            </button>
          </div>
        </div>

        {/* App Selector Row */}
        <div
          role="tablist"
          aria-label={lang === 'vi' ? 'Chọn ứng dụng để xem Privacy Policy' : 'Select app privacy policy'}
          className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-xl mb-6"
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
            {lang === 'vi' ? 'Chính sách chung (Tất cả App)' : 'Master Studio Policy'}
          </button>

          {IOS_APPS.map((app) => (
            <button
              key={app.id}
              type="button"
              role="tab"
              aria-selected={selectedAppId === app.id}
              onClick={() => onSelectAppId(app.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedAppId === app.id
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {app.name}
            </button>
          ))}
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
                  {isVi ? `Cập nhật: ${effectiveDate}` : `Effective: ${effectiveDate}`}
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                {selectedApp
                  ? isVi
                    ? `Chính sách quyền riêng tư & Điều khoản — ${selectedApp.name}`
                    : `Privacy Policy & App Store Disclosures — ${selectedApp.name}`
                  : isVi
                  ? 'Chính sách quyền riêng tư tổng thể — Prime Faithful Limited'
                  : 'Master iOS Privacy Policy — Prime Faithful Limited'}
              </h3>
            </div>

            {/* Sub-Tabs for Policy / Nutrition Label / Terms / Data Deletion */}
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
                  {isVi ? tab.labelVi : tab.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Document Body */}
          <div className="p-6 sm:p-10 bg-white">
            {/* TAB 1: FULL PRIVACY POLICY */}
            {activeDocTab === 'policy' && (
              <div className="max-w-4xl space-y-8 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {/* Summary Callout (clean hairline border, no thick left bar) */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      {isVi ? 'Tóm tắt cam kết quyền riêng tư' : 'Privacy Commitment Summary'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-800">
                    {selectedApp
                      ? isVi
                        ? selectedApp.privacySummaryVi
                        : selectedApp.privacySummaryEn
                      : isVi
                      ? 'Prime Faithful Limited thiết kế các ứng dụng sáng tạo iOS (FPE OC Maker, Pony Avatar, Anime Avatar, Cat Emoji Maker và Emoji Maker) theo nguyên tắc lưu trữ tác phẩm cục bộ trên thiết bị. Chúng tôi không yêu cầu tài khoản, không đọc ảnh cá nhân trong Photos của bạn và tôn trọng tuyệt đối lựa chọn App Tracking Transparency (ATT) của Apple.'
                      : 'Prime Faithful Limited builds its iOS creative studios (FPE OC Maker, Pony Avatar, Anime Avatar, Cat Emoji Maker, and Emoji Maker) with local-first artwork storage. We do not require account sign-ups, never read your personal Photos library, and strictly honor Apple App Tracking Transparency (ATT) choices.'}
                  </p>
                </div>

                {/* Section 1 */}
                <div className="space-y-2.5">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? '1. Phạm vi áp dụng & Đơn vị kiểm soát dữ liệu'
                      : '1. Scope & Data Controller'}
                  </h4>
                  <p>
                    {isVi
                      ? `Chính sách quyền riêng tư này mô tả cách ${STUDIO_CONTACT.companyLegalVi} ("chúng tôi") xử lý thông tin khi bạn tải xuống và sử dụng ${
                          selectedApp
                            ? `ứng dụng iOS ${selectedApp.name} (Bundle ID: ${selectedApp.bundleId}, App Store ID: ${selectedApp.trackId})`
                            : 'các ứng dụng iOS do chúng tôi phát hành trên Apple App Store (bao gồm FPE OC Maker: Avatar Creator, Pony Avatar: OC Maker, Anime Avatar: Couple Maker, Cat Emoji Maker: Cute Emoji và Emoji Maker: Emoji Creator)'
                        }.`
                      : `This Privacy Policy explains how ${STUDIO_CONTACT.companyLegalEn} ("we", "our", or "us") handles information when you download and use ${
                          selectedApp
                            ? `the ${selectedApp.name} iOS application (Bundle ID: ${selectedApp.bundleId}, App Store ID: ${selectedApp.trackId})`
                            : 'our iOS applications published on the Apple App Store (including FPE OC Maker: Avatar Creator, Pony Avatar: OC Maker, Anime Avatar: Couple Maker, Cat Emoji Maker: Cute Emoji, and Emoji Maker: Emoji Creator)'
                        }.`}
                  </p>
                </div>

                {/* Section 2 */}
                <div className="space-y-3">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? '2. Dữ liệu được xử lý & Quyền truy cập iOS'
                      : '2. Information Processed & iOS System Permissions'}
                  </h4>
                  {selectedApp ? (
                    <div className="space-y-3">
                      <p>
                        {isVi
                          ? `${selectedApp.name} chỉ yêu cầu các quyền hệ thống iOS thực sự cần thiết cho tính năng bạn chủ động kích hoạt:`
                          : `${selectedApp.name} requests only the iOS system permissions strictly required for user-initiated features:`}
                      </p>
                      <ul className="space-y-2 pl-5 list-disc">
                        {(isVi ? selectedApp.permissionsVi : selectedApp.permissionsEn).map(
                          (perm, idx) => (
                            <li key={idx}>
                              <span className="font-semibold text-slate-900">{perm.name}:</span>{' '}
                              {perm.usage}
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  ) : (
                    <ul className="space-y-2 pl-5 list-disc">
                      <li>
                        <span className="font-semibold text-slate-900">
                          {isVi ? 'Tác phẩm bạn tự thiết kế (OC, Avatar, Emoji, Sticker):' : 'User-Created Artwork (OCs, Avatars, Emojis & Stickers):'}
                        </span>{' '}
                        {isVi
                          ? 'Được kết xuất và lưu hoàn toàn cục bộ trong bộ nhớ ứng dụng trên thiết bị iOS hoặc lưu vào Camera Roll khi bạn chủ động nhấn Save (chỉ dùng quyền Add-Only Photo Library).'
                          : 'Rendered and stored locally on your iOS device, and exported to your Camera Roll only when you tap Save using Add-Only Photo Library permission.'}
                      </li>
                      <li>
                        <span className="font-semibold text-slate-900">
                          {isVi ? 'Chẩn đoán lỗi & Hiệu năng:' : 'Crash Diagnostics & Stability:'}
                        </span>{' '}
                        {isVi
                          ? 'Nhật ký lỗi stack trace ẩn danh cùng dòng máy và phiên bản iOS có thể được ghi nhận để kỹ sư khắc phục lỗi treo ứng dụng.'
                          : 'Anonymous crash stack traces, device model, and iOS version telemetry may be collected solely to diagnose software defects.'}
                      </li>
                      <li>
                        <span className="font-semibold text-slate-900">
                          {isVi ? 'Thông tin giao dịch App Store:' : 'App Store Purchase Entitlements:'}
                        </span>{' '}
                        {isVi
                          ? 'Nếu ứng dụng có vật phẩm mở khóa qua Apple StoreKit, chúng tôi chỉ nhận mã xác thực biên lai ẩn danh từ Apple và không tiếp cận thông tin thẻ thanh toán của bạn.'
                          : 'Where optional in-app items exist via Apple StoreKit, we receive only anonymous Apple receipt tokens and never access your billing details.'}
                      </li>
                    </ul>
                  )}
                </div>

                {/* Section 3 */}
                <div className="space-y-2.5">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? '3. Minh bạch theo dõi quảng cáo (Apple ATT & IDFA)'
                      : '3. App Tracking Transparency (ATT) & Advertising Choices'}
                  </h4>
                  <p>
                    {isVi
                      ? 'Để duy trì các ứng dụng sáng tạo miễn phí trên App Store, một số ứng dụng có thể hiển thị quảng cáo từ đối tác được chứng nhận (như Google AdMob). Chúng tôi luôn hiển thị hộp thoại App Tracking Transparency (ATT) của Apple để bạn toàn quyền chọn "Cho phép" hoặc "Yêu cầu ứng dụng không theo dõi". Nếu bạn từ chối, ứng dụng tuyệt đối không truy cập IDFA.'
                      : 'To keep our creative apps free to download on the App Store, certain titles may display ads served by certified partners such as Google AdMob. We strictly present Apple’s App Tracking Transparency (ATT) prompt so you choose whether to allow cross-app identifiers (IDFA). If you ask the app not to track, IDFA is never accessed.'}
                  </p>
                </div>

                {/* Section 4 */}
                <div className="space-y-3">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? '4. Dịch vụ nền tảng & SDK bên thứ ba'
                      : '4. Platform Services & Third-Party SDKs'}
                  </h4>
                  {selectedApp ? (
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
                      {selectedApp.thirdPartySdks.map((sdk, i) => (
                        <div key={i} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="font-semibold text-slate-900 text-sm">{sdk.name}</div>
                            <div className="text-xs text-slate-600">
                              {isVi ? sdk.roleVi : sdk.roleEn}
                            </div>
                          </div>
                          <a
                            href={sdk.policyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
                          >
                            {isVi ? 'Chính sách đối tác' : 'Partner Policy'}
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>
                      {isVi
                        ? 'Chúng tôi sử dụng các framework gốc của Apple (SwiftUI, UIKit, CoreGraphics, PhotoKit, StoreKit) kết hợp với dịch vụ quảng cáo tuân thủ ATT và báo cáo lỗi kỹ thuật ẩn danh (Google AdMob / Firebase Crashlytics).'
                        : 'We rely on Apple system frameworks (SwiftUI, UIKit, CoreGraphics, PhotoKit, StoreKit) alongside ATT-governed advertising and anonymized crash reporting services (Google AdMob / Firebase Crashlytics).'}
                    </p>
                  )}
                </div>

                {/* Section 5 */}
                <div className="space-y-2.5">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? '5. Thời gian lưu trữ, Quyền trẻ em (COPPA) & Quyền người dùng (GDPR / CCPA)'
                      : '5. Retention, Children’s Privacy (COPPA) & User Rights (GDPR / CCPA)'}
                  </h4>
                  <p>
                    {selectedApp
                      ? isVi
                        ? selectedApp.dataRetentionVi
                        : selectedApp.dataRetentionEn
                      : isVi
                      ? 'Dữ liệu cục bộ nằm trên thiết bị cho tới khi bạn xóa hoặc gỡ ứng dụng. Các ứng dụng của chúng tôi không hướng tới trẻ em dưới 13 tuổi và không cố ý thu thập dữ liệu trẻ em.'
                      : 'Local data remains on your device until deleted by you or upon app uninstallation. Our applications are not directed to children under 13 and we do not knowingly collect personal data from minors.'}
                  </p>
                  <p>
                    {isVi
                      ? 'Theo quy định GDPR (Châu Âu), CCPA (California) và pháp luật bảo vệ dữ liệu cá nhân hiện hành, bạn có quyền yêu cầu truy cập, xuất dữ liệu hoặc xóa vĩnh viễn mọi dữ liệu liên quan đến mình bất cứ lúc nào.'
                      : 'Under GDPR, CCPA, and applicable privacy laws, you retain full rights to access, export, rectify, or permanently erase any data associated with your usage at any time.'}
                  </p>
                </div>

                {/* Section 6 */}
                <div className="space-y-2.5 pt-4 border-t border-slate-200">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi ? '6. Liên hệ Bộ phận Bảo vệ Dữ liệu (DPO)' : '6. Privacy & DPO Contact'}
                  </h4>
                  <p>
                    {isVi
                      ? `Mọi câu hỏi về chính sách quyền riêng tư hoặc yêu cầu thực thi quyền dữ liệu đối với ${subjectName}, vui lòng gửi email tới:`
                      : `For questions regarding this Privacy Policy or data rights requests for ${subjectName}, please contact our Data Protection Desk:`}
                  </p>
                  <div className="text-sm font-mono text-slate-900 space-y-1">
                    <div>Email: {STUDIO_CONTACT.privacyEmail}</div>
                    <div>Support: {STUDIO_CONTACT.supportEmail}</div>
                    <div>
                      {isVi ? 'Địa chỉ: ' : 'Address: '}
                      {isVi ? STUDIO_CONTACT.addressVi : STUDIO_CONTACT.addressEn}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: APPLE APP PRIVACY NUTRITION LABEL */}
            {activeDocTab === 'nutrition' && (
              <div className="space-y-6">
                <div className="max-w-3xl space-y-2">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? `Bảng kê khai Apple App Privacy Label — ${subjectName}`
                      : `Apple App Store Privacy Nutrition Label — ${subjectName}`}
                  </h4>
                  <p className="text-sm text-slate-600">
                    {isVi
                      ? 'Bảng minh bạch các loại dữ liệu theo tiêu chuẩn kê khai trên trang sản phẩm Apple App Store.'
                      : 'Structured breakdown mirroring Apple App Store Connect Privacy Disclosures.'}
                  </p>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                        <th className="py-3.5 px-4 font-semibold">
                          {isVi ? 'Loại dữ liệu' : 'Data Category'}
                        </th>
                        <th className="py-3.5 px-4 font-semibold">
                          {isVi ? 'Thu thập bởi App' : 'Collected'}
                        </th>
                        <th className="py-3.5 px-4 font-semibold">
                          {isVi ? 'Liên kết danh tính' : 'Linked to You'}
                        </th>
                        <th className="py-3.5 px-4 font-semibold">
                          {isVi ? 'Theo dõi (Tracking)' : 'Used to Track'}
                        </th>
                        <th className="py-3.5 px-4 font-semibold">
                          {isVi ? 'Mục đích & Chi tiết' : 'Purpose & Scope'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {(selectedApp
                        ? selectedApp.nutritionLabels
                        : IOS_APPS.flatMap((a) =>
                            a.nutritionLabels.map((n) => ({
                              ...n,
                              categoryVi: `${a.name}: ${n.categoryVi}`,
                              categoryEn: `${a.name}: ${n.categoryEn}`,
                            }))
                          )
                      ).map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 font-medium text-slate-900">
                            {isVi ? row.categoryVi : row.categoryEn}
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700">
                            {row.collected ? (isVi ? 'Có' : 'Yes') : isVi ? 'Không' : 'No'}
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700">
                            {row.linkedToUser ? (isVi ? 'Có' : 'Yes') : isVi ? 'Không' : 'No'}
                          </td>
                          <td
                            className={`py-3.5 px-4 font-mono tabular-nums font-semibold ${
                              row.usedForTracking ? 'text-amber-700' : 'text-emerald-700'
                            }`}
                          >
                            {row.usedForTracking
                              ? isVi
                                ? 'Có (ATT)'
                                : 'Yes (ATT)'
                              : isVi
                              ? 'Không'
                              : 'No'}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            <div className="font-medium text-slate-800">
                              {isVi ? row.purposeVi : row.purposeEn}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {isVi ? row.dataPointsVi : row.dataPointsEn}
                            </div>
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
                  <span>
                    {isVi
                      ? 'Điều khoản sử dụng & Thanh toán gói thuê bao Apple App Store'
                      : 'Terms of Use & Apple In-App Subscription Disclosures'}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? '1. Thỏa thuận cấp phép người dùng cuối (Apple Standard EULA)'
                      : '1. End-User License Agreement (EULA)'}
                  </h4>
                  <p>
                    {isVi
                      ? `Khi tải xuống và sử dụng ${subjectName}, bạn đồng ý tuân thủ Điều khoản sử dụng của Prime Faithful Limited và Thỏa thuận cấp phép tiêu chuẩn của Apple (Apple Standard EULA). Ứng dụng được cấp phép sử dụng cho mục đích cá nhân hoặc công việc hợp pháp trên các thiết bị Apple đứng tên Apple ID của bạn.`
                      : `By downloading or using ${subjectName}, you agree to these Terms of Use and Apple's Standard Licensed Application End User License Agreement (EULA).`}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? '2. Gói thuê bao tự động gia hạn & Dùng thử miễn phí (StoreKit 2)'
                      : '2. Auto-Renewable Subscriptions & Free Trials'}
                  </h4>
                  <ul className="space-y-2 pl-5 list-disc">
                    <li>
                      {isVi
                        ? 'Khoản thanh toán sẽ được trừ vào tài khoản Apple ID của bạn ngay khi xác nhận mua hàng qua Face ID / Touch ID.'
                        : 'Payment is charged to your Apple ID account at confirmation of purchase.'}
                    </li>
                    <li>
                      {isVi
                        ? 'Gói thuê bao tự động gia hạn trừ khi bạn tắt tính năng tự động gia hạn ít nhất 24 giờ trước khi kết thúc chu kỳ hiện tại.'
                        : 'Subscriptions automatically renew unless auto-renew is turned off at least 24 hours before the end of the current period.'}
                    </li>
                    <li>
                      {isVi
                        ? 'Phần thời gian dùng thử miễn phí chưa sử dụng hết (nếu có) sẽ hết hiệu lực khi người dùng mua gói đăng ký chính thức.'
                        : 'Any unused portion of a free trial period is forfeited when a paid subscription is purchased.'}
                    </li>
                    <li>
                      {isVi
                        ? 'Quản lý và hủy gói bất kỳ lúc nào tại: Cài đặt iPhone → Apple ID → Đăng ký (Subscriptions).'
                        : 'You can manage or cancel subscriptions anytime in iPhone Settings → Apple ID → Subscriptions.'}
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi ? '3. Chính sách hoàn tiền' : '3. Refunds'}
                  </h4>
                  <p>
                    {isVi
                      ? 'Vì Apple trực tiếp xử lý mọi giao dịch thanh toán trên App Store, các yêu cầu hoàn tiền được thực hiện thông qua cổng chính thức của Apple tại reportaproblem.apple.com.'
                      : 'Because Apple processes all App Store billing directly, refund requests are handled by Apple at reportaproblem.apple.com.'}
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
                    <span>
                      {isVi
                        ? 'Quyền xóa tài khoản & dữ liệu (Apple Guideline 5.1.1(v))'
                        : 'Account & Data Deletion Controls (Apple Guideline 5.1.1(v))'}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {isVi
                      ? `Cách xóa toàn bộ dữ liệu trong ${subjectName}`
                      : `How to permanently delete your data in ${subjectName}`}
                  </h4>
                </div>

                {selectedApp ? (
                  <ol className="space-y-3 border border-slate-200 rounded-xl bg-slate-50 p-5 list-decimal list-inside text-sm text-slate-700">
                    {(isVi ? selectedApp.deletionStepsVi : selectedApp.deletionStepsEn).map(
                      (step, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {step}
                        </li>
                      )
                    )}
                  </ol>
                ) : (
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
                    {IOS_APPS.map((app) => (
                      <div key={app.id} className="p-5 space-y-2">
                        <div className="font-display font-bold text-slate-900">{app.name}</div>
                        <ol className="space-y-1 list-decimal list-inside text-xs sm:text-sm text-slate-600">
                          {(isVi ? app.deletionStepsVi : app.deletionStepsEn).map((st, idx) => (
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
                    <span>
                      {isVi
                        ? 'Gửi yêu cầu xóa dữ liệu tới DPO'
                        : 'Submit Data Deletion Request'}
                    </span>
                  </button>

                  <span className="text-xs text-slate-500">
                    {isVi
                      ? `Hoặc email trực tiếp tới ${STUDIO_CONTACT.privacyEmail}`
                      : `Or email ${STUDIO_CONTACT.privacyEmail}`}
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
