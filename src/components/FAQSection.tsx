import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { APP_FAQS } from '../data/iosAppsData.ts';

interface FAQSectionProps {
  lang: 'vi' | 'en';
}

export const FAQSection: React.FC<FAQSectionProps> = ({ lang }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <div className="text-xs font-semibold text-blue-700 tracking-wide">
            {lang === 'vi' ? '03. Giải đáp cho người dùng iOS' : '03. iOS User Questions'}
          </div>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            {lang === 'vi'
              ? 'Câu hỏi thường gặp về ứng dụng & quyền riêng tư'
              : 'Frequently asked questions on our iOS apps & privacy'}
          </h2>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
          {APP_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx}>
                <button
                  onClick={() => toggle(idx)}
                  type="button"
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left text-sm sm:text-base font-semibold text-slate-900 hover:text-blue-700 transition-colors"
                >
                  <span>{lang === 'vi' ? faq.questionVi : faq.questionEn}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-700' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-sm text-slate-600 leading-relaxed">
                    {lang === 'vi' ? faq.answerVi : faq.answerEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
