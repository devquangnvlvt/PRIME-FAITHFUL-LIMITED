import React from 'react';
import { Cpu, Layers, ShieldCheck } from 'lucide-react';
import { STUDIO_PRINCIPLES } from '../data/iosAppsData.ts';

interface AboutCompanyProps {
  lang: 'vi' | 'en';
}

export const AboutCompany: React.FC<AboutCompanyProps> = ({ lang }) => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs font-semibold text-blue-700 tracking-wide">
              {lang === 'vi' ? '02. Tầm nhìn & Công nghệ Studio' : '02. Studio Vision & Engineering'}
            </div>

            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900"
            >
              {lang === 'vi'
                ? 'Innovating The Future — Từ phòng lab đến hàng triệu thiết bị Apple'
                : 'Innovating The Future — From focused R&D to millions of Apple devices'}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'vi'
                ? 'Prime Faithful Limited hoạt động theo mô hình nhà phát hành sản phẩm ứng dụng di động độc lập. Chúng tôi không nhận gia công phần mềm cho bên thứ ba mà dồn toàn bộ năng lực thiết kế, AI và kỹ thuật iOS vào việc xây dựng các công cụ tiện ích chất lượng cao, dễ dùng và tôn trọng quyền riêng tư của người dùng.'
                : 'Prime Faithful Limited operates exclusively as an independent mobile product studio. Rather than taking client outsourcing contracts, we invest all design, AI, and native iOS engineering capacity into building our own portfolio of reliable, privacy-respecting consumer apps.'}
            </p>

            {/* Clean Apple Ecosystem Stack Row */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900">Apple Neural Engine</div>
                  <div className="text-slate-500 mt-0.5">CoreML · VisionKit</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900">Native iOS Stack</div>
                  <div className="text-slate-500 mt-0.5">Swift 6 · SwiftUI</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900">App Store Compliance</div>
                  <div className="text-slate-500 mt-0.5">StoreKit 2 · ATT</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3 Numbered Editorial Principles */}
          <div className="lg:col-span-7 divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white">
            {STUDIO_PRINCIPLES.map((item) => (
              <div key={item.number} className="p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
                <div className="font-mono text-sm font-semibold text-blue-700 shrink-0 tabular-nums">
                  {item.number}.
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {lang === 'vi' ? item.titleVi : item.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'vi' ? item.descVi : item.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
