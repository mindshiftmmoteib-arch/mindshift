'use client';

import { useState } from 'react';

interface NewsletterSignupProps {
  isArabic?: boolean;
  compact?: boolean;
}

export default function NewsletterSignup({ isArabic = false, compact = false }: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(isArabic ? 'شكراً لاشتراكك!' : 'Thank you for subscribing!');
        setEmail('');
        setName('');
      } else {
        setStatus('error');
        setMessage(data.error || (isArabic ? 'حدث خطأ. يرجى المحاولة مرة أخرى.' : 'An error occurred. Please try again.'));
      }
    } catch (error) {
      setStatus('error');
      setMessage(isArabic ? 'حدث خطأ. يرجى المحاولة مرة أخرى.' : 'An error occurred. Please try again.');
    }

    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 5000);
  };

  if (compact) {
    // Compact version for footer
    return (
      <div className="w-full max-w-md mx-auto">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-5 py-3 text-sm rounded-full border border-white/15 bg-white/10 text-[#F2EAD9] placeholder:text-[#F2EAD9]/50 focus:outline-none focus:ring-2 focus:ring-[#F5E6A3] focus:border-transparent transition-all"
            placeholder={isArabic ? 'بريدك الإلكتروني' : 'Your email'}
            dir="ltr"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="px-6 py-3 text-sm rounded-full font-semibold text-[#0D1A12] hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all whitespace-nowrap shadow"
            style={{ background: '#F5E6A3' }}
          >
            {status === 'loading'
              ? (isArabic ? 'إرسال...' : 'Sending...')
              : (isArabic ? 'اشترك' : 'Subscribe')}
          </button>
        </form>

        {message && (
          <div
            className={`mt-3 px-4 py-2 rounded-full text-center text-sm font-medium ${
              status === 'success'
                ? 'text-[#0D1A12]'
                : 'text-[#0D1A12]'
            }`}
            style={{ background: status === 'success' ? '#B9C9A8' : '#F0C9B8' }}
          >
            {message}
          </div>
        )}
      </div>
    );
  }

  // Regular version for pages
  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#8a9b7a] mb-2">
            {isArabic ? 'الاسم (اختياري)' : 'Name (optional)'}
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-5 py-3 rounded-full border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F5E6A3] focus:border-transparent transition-all"
            placeholder={isArabic ? 'أدخل اسمك' : 'Enter your name'}
            dir={isArabic ? 'rtl' : 'ltr'}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#8a9b7a] mb-2">
            {isArabic ? 'البريد الإلكتروني *' : 'Email Address *'}
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-5 py-3 rounded-full border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F5E6A3] focus:border-transparent transition-all"
            placeholder={isArabic ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
            dir="ltr"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full px-6 py-3 rounded-full font-semibold text-[#0D1A12] hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
          style={{ background: '#F5E6A3' }}
        >
          {status === 'loading'
            ? (isArabic ? 'جاري الإرسال...' : 'Subscribing...')
            : (isArabic ? 'اشترك في النشرة' : 'Subscribe to Newsletter')}
        </button>

        {message && (
          <div
            className="px-4 py-2.5 rounded-full text-center text-sm font-medium text-[#0D1A12]"
            style={{ background: status === 'success' ? '#B9C9A8' : '#F0C9B8' }}
          >
            {message}
          </div>
        )}
      </form>
    </div>
  );
}
