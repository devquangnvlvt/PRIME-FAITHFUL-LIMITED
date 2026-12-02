import React, { useEffect, useState } from 'react';
import { AlertCircle, Building2, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { IOS_APPS, STUDIO_CONTACT } from '../data/iosAppsData.ts';

interface ContactSectionProps {
  lang: 'vi' | 'en';
  preSelectedApp?: string;
  preSelectedTopic?: 'support' | 'subscription' | 'privacy-deletion' | 'partnership';
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  preSelectedApp,
  preSelectedTopic,
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    appName: IOS_APPS[0].name,
    topic: 'support',
    iosDevice: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (preSelectedApp || preSelectedTopic) {
      setFormData((prev) => ({
        ...prev,
        appName: preSelectedApp || prev.appName,
        topic: preSelectedTopic || prev.topic,
      }));
      setSubmitted(false);
    }
  }, [preSelectedApp, preSelectedTopic]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = lang === 'vi' ? 'Vui lòng nhập tên của bạn' : 'Please enter your name';
    }
    if (!formData.email.trim()) {
      newErrors.email = lang === 'vi' ? 'Vui lòng nhập email để nhận phản hồi' : 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = lang === 'vi' ? 'Định dạng email không hợp lệ' : 'Invalid email address format';
    }
    if (!formData.message.trim()) {
      newErrors.message =
        lang === 'vi' ? 'Vui lòng mô tả vấn đề hoặc yêu cầu của bạn' : 'Please describe your request';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setTicketId(`PF-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
    }, 450);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="text-xs font-semibold text-blue-700 tracking-wide">
            {lang === 'vi' ? '04. Hỗ trợ người dùng & Yêu cầu dữ liệu' : '04. App Support & Privacy Desk'}
          </div>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900"
          >
            {lang === 'vi'
              ? 'Liên hệ hỗ trợ ứng dụng iOS hoặc gửi yêu cầu Privacy'
              : 'Contact iOS App Support or submit a Privacy request'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {lang === 'vi'
              ? 'Gặp sự cố khi sử dụng app, cần hỗ trợ khôi phục gói Pro trên Apple App Store hoặc muốn yêu cầu xóa dữ liệu? Đội ngũ kỹ thuật phản hồi trong vòng 24–48 giờ.'
              : 'Need help with an iOS feature, StoreKit subscription restoration, or a GDPR/App Store data deletion request? Our product team responds within 24–48 business hours.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-slate-500 tabular-nums">
                  {lang === 'vi' ? `Mã tiếp nhận: ${ticketId}` : `Reference Ticket: ${ticketId}`}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {lang === 'vi' ? 'Đã ghi nhận yêu cầu hỗ trợ' : 'Support Request Received'}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  {lang === 'vi'
                    ? `Cảm ơn ${formData.fullName}. Yêu cầu liên quan đến ứng dụng ${formData.appName} đã được chuyển tới bộ phận hỗ trợ & bảo mật. Chúng tôi sẽ phản hồi qua ${formData.email}.`
                    : `Thank you, ${formData.fullName}. Your inquiry regarding ${formData.appName} has been routed to our support and privacy desk at ${formData.email}.`}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        appName: IOS_APPS[0].name,
                        topic: 'support',
                        iosDevice: '',
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    {lang === 'vi' ? 'Gửi yêu cầu khác' : 'Submit Another Inquiry'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="support-name" className="text-xs font-semibold text-slate-700">
                      {lang === 'vi' ? 'Họ và tên *' : 'Full Name *'}
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={lang === 'vi' ? 'Nguyễn Minh Anh' : 'Alex Nguyen'}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700 ${
                        errors.fullName ? 'border-red-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="support-email" className="text-xs font-semibold text-slate-700">
                      {lang === 'vi' ? 'Email liên hệ *' : 'Email Address *'}
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="user@icloud.com"
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700 ${
                        errors.email ? 'border-red-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="support-app" className="text-xs font-semibold text-slate-700">
                      {lang === 'vi' ? 'Ứng dụng iOS liên quan' : 'iOS Application'}
                    </label>
                    <select
                      id="support-app"
                      value={formData.appName}
                      onChange={(e) => setFormData({ ...formData, appName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700"
                    >
                      {IOS_APPS.map((app) => (
                        <option key={app.id} value={app.name}>
                          {app.name} ({app.bundleId})
                        </option>
                      ))}
                      <option value="All iOS Apps">
                        {lang === 'vi' ? 'Tất cả ứng dụng / Chung' : 'All iOS Apps / General'}
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="support-topic" className="text-xs font-semibold text-slate-700">
                      {lang === 'vi' ? 'Chủ đề yêu cầu' : 'Request Topic'}
                    </label>
                    <select
                      id="support-topic"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700"
                    >
                      <option value="support">
                        {lang === 'vi' ? 'Hỗ trợ kỹ thuật & Báo lỗi App' : 'App Support & Bug Report'}
                      </option>
                      <option value="subscription">
                        {lang === 'vi' ? 'Gói Pro & Khôi phục giao dịch' : 'Subscriptions & Restore Purchase'}
                      </option>
                      <option value="privacy-deletion">
                        {lang === 'vi' ? 'Quyền riêng tư & Yêu cầu xóa dữ liệu' : 'Privacy & Data Deletion Request'}
                      </option>
                      <option value="partnership">
                        {lang === 'vi' ? 'Hợp tác phát hành / Truyền thông' : 'Press & Publishing Partnership'}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="support-device" className="text-xs font-semibold text-slate-700">
                    {lang === 'vi' ? 'Thiết bị & Phiên bản iOS (tùy chọn)' : 'Device & iOS Version (Optional)'}
                  </label>
                  <input
                    id="support-device"
                    type="text"
                    value={formData.iosDevice}
                    onChange={(e) => setFormData({ ...formData, iosDevice: e.target.value })}
                    placeholder="iPhone 16 Pro · iOS 18.3"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="support-message" className="text-xs font-semibold text-slate-700">
                    {lang === 'vi' ? 'Nội dung chi tiết *' : 'Details *'}
                  </label>
                  <textarea
                    id="support-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      lang === 'vi'
                        ? 'Mô tả chi tiết tình trạng bạn gặp phải hoặc yêu cầu về dữ liệu cá nhân...'
                        : 'Describe your support question or data deletion request...'
                    }
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700 ${
                      errors.message ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 min-h-[44px] rounded-lg bg-blue-700 hover:bg-blue-800 text-sm font-semibold text-white transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {loading
                      ? lang === 'vi'
                        ? 'Đang gửi yêu cầu...'
                        : 'Submitting...'
                      : lang === 'vi'
                      ? 'Gửi yêu cầu hỗ trợ'
                      : 'Submit Request'}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right Studio Support & DPO Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {lang === 'vi' ? 'Kênh tiếp nhận chính thức' : 'Official Support & Privacy Channels'}
              </h3>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-slate-500">
                      {lang === 'vi' ? 'Tên doanh nghiệp:' : 'Business Name:'}
                    </div>
                    <div className="font-semibold text-slate-900">
                      {STUDIO_CONTACT.companyLegalEn}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-slate-500">
                      {lang === 'vi' ? 'Địa chỉ đầy đủ:' : 'Full Address:'}
                    </div>
                    <div className="text-slate-900 leading-relaxed">
                      {lang === 'vi' ? STUDIO_CONTACT.addressVi : STUDIO_CONTACT.addressEn}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-slate-500">
                      {lang === 'vi' ? 'Số điện thoại:' : 'Phone Number:'}
                    </div>
                    <a
                      href={`tel:${STUDIO_CONTACT.phone}`}
                      className="font-mono text-slate-900 hover:text-blue-700"
                    >
                      {STUDIO_CONTACT.phone}
                    </a>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 space-y-3">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-slate-500">
                        {lang === 'vi' ? 'Hỗ trợ người dùng iOS:' : 'iOS App Support:'}
                      </div>
                      <a
                        href={`mailto:${STUDIO_CONTACT.supportEmail}`}
                        className="font-mono text-slate-900 hover:text-blue-700"
                      >
                        {STUDIO_CONTACT.supportEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-slate-500">
                        {lang === 'vi' ? 'Bộ phận Quyền riêng tư (DPO):' : 'Privacy & DPO Desk:'}
                      </div>
                      <a
                        href={`mailto:${STUDIO_CONTACT.privacyEmail}`}
                        className="font-mono text-slate-900 hover:text-blue-700"
                      >
                        {STUDIO_CONTACT.privacyEmail}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
