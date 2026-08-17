"use client"

import { usePathname } from 'next/navigation';
import NewsletterSignup from './NewsletterSignup';

export default function Footer() {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith('/ar');

  return (
    <footer
      className="mt-auto w-full text-[#F2EAD9] pt-14 pb-8 px-4 sm:px-8 rounded-t-[2.5rem]"
      style={{ background: '#0D1A12' }}
    >
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Newsletter Section */}
        <div className="text-center space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B9C9A8]">
            {isArabic ? 'ابق على تواصل' : "Let's Stay Connected"}
          </span>
          <h2
            className="text-[#F2EAD9]"
            style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}
          >
            {isArabic
              ? 'اشترك لتلقي رؤى القيادة والتحديثات'
              : 'Leadership insights, straight to your inbox'}
          </h2>
          <NewsletterSignup isArabic={isArabic} compact={true} />
        </div>

        {/* Divider */}
        <div className="border-t border-white/10"></div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs text-[#F2EAD9]/60">© {new Date().getFullYear()} MINDSHIFT ARABIA. All rights reserved.</p>
          <p className="text-xs text-[#F2EAD9]/60 italic" style={{ fontFamily: 'var(--font-fraunces)' }}>
            {isArabic ? 'مساعدة المديرين على بناء حياة متوازنة' : 'Balance Minds. Build Futures.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
