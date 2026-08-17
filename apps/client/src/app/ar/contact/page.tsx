"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Tajawal } from "next/font/google"
import NewsletterSignup from "@/components/NewsletterSignup"

const tajawal = Tajawal({
  weight: ['400', '500', '700'],
  subsets: ["arabic"],
  display: 'swap',
})

export default function ContactPageArabic() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    document.documentElement.setAttribute('dir', 'rtl')
    document.documentElement.setAttribute('lang', 'ar')

    return () => {
      document.documentElement.setAttribute('dir', 'ltr')
      document.documentElement.setAttribute('lang', 'en')
    }
  }, [])

  return (
    <main className={`space-y-12 sm:space-y-16 relative ${tajawal.className}`}>
      {/* Hero */}
      <section className="text-center space-y-4 px-2">
        <span className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a] transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          ابدأ الآن
        </span>
        <h1 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0D1A12] transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          احجز استشارتك المجانية
        </h1>
        <p className={`mx-auto max-w-3xl text-base sm:text-lg text-slate-600 px-2 transition-all duration-1000 delay-300 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          اتخذ الخطوة الأولى نحو تحويل قيادتك. جدول استشارة مجانية مع الكوتش متعب بن ناصر العجمي.
        </p>
      </section>

      {/* Main Content */}
      <section className="grid md:grid-cols-2 gap-4 sm:gap-6">
        {/* Calendly Embed */}
        <div className="rounded-[2rem] shadow-sm p-6 sm:p-8 space-y-6" style={{ background: '#0D1A12' }}>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#F2EAD9]">جدول مكالمتك</h2>
            <p className="text-base text-[#F2EAD9]/80">
              اضغط على الزر أدناه لعرض الأوقات المتاحة وحجز مكالمة استشارية مجانية لمدة 30 دقيقة.
            </p>
            <ul className="space-y-2 text-sm text-[#F2EAD9]/90">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>جلسة مجانية لمدة 30 دقيقة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>مناقشة أهدافك القيادية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>تعرف على برامج الكوتشينغ</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>لا يوجد التزام أو تعهد مطلوب</span>
              </li>
            </ul>
          </div>

          <Link
            href="https://calendly.com/coach_moteib"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center rounded-full px-6 py-4 font-semibold text-lg text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#F5E6A3' }}
          >
            عرض الأوقات المتاحة
          </Link>

          <p className="text-xs text-[#F2EAD9]/50 text-center">
            ستتم إعادة توجيهك إلى Calendly لاختيار التاريخ والوقت المفضلين لديك
          </p>
        </div>

        {/* What to Expect */}
        <div className="space-y-4 sm:space-y-6">
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-bold text-[#0D1A12]">ماذا تتوقع</h2>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#0D1A12] flex items-center gap-2">
                  <span className="text-[#8a9b7a]">1.</span> التحضير للمكالمة
                </h3>
                <p className="text-sm text-slate-600">
                  بعد الحجز، ستتلقى بريدًا إلكترونيًا تأكيديًا مع استبيان موجز لمساعدتنا على فهم أهدافك وتحدياتك.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#0D1A12] flex items-center gap-2">
                  <span className="text-[#8a9b7a]">2.</span> جلسة الاكتشاف
                </h3>
                <p className="text-sm text-slate-600">
                  خلال مكالمتنا، سنناقش رحلتك القيادية والتحديات الحالية والطموحات. هذا وقتك لطرح الأسئلة ومعرفة المزيد عن الكوتشينغ.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#0D1A12] flex items-center gap-2">
                  <span className="text-[#8a9b7a]">3.</span> توصيات البرنامج
                </h3>
                <p className="text-sm text-slate-600">
                  بناءً على احتياجاتك، سيوصي الكوتش متعب بن ناصر بالبرنامج الذي يتماشى بشكل أفضل مع أهدافك وجدولك الزمني.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#0D1A12] flex items-center gap-2">
                  <span className="text-[#8a9b7a]">4.</span> الخطوات التالية
                </h3>
                <p className="text-sm text-slate-600">
                  إذا كنا متوافقين بشكل جيد، سنناقش خيارات التسجيل والخطوات التالية. لا يوجد ضغط—هذه مجرد محادثة استكشافية.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] p-6 sm:p-8 space-y-3" style={{ background: '#B9C9A8' }}>
            <h3 className="text-lg font-semibold text-[#0D1A12]">لديك أسئلة؟</h3>
            <p className="text-sm text-[#0D1A12]/80">
              إذا كنت ترغب في معرفة المزيد قبل الحجز، لا تتردد في استكشاف برامج الكوتشينغ الخاصة بنا أو معرفة المزيد عن الكوتش متعب بن ناصر.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/ar/programs"
                className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-white text-[#0D1A12] hover:brightness-95 transition-all"
              >
                عرض البرامج
              </Link>
              <Link
                href="/ar/coach"
                className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-white text-[#0D1A12] hover:brightness-95 transition-all"
              >
                عن الكوتش متعب بن ناصر
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Book Now */}
      <section className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-10 space-y-8">
        <h2 className="text-2xl font-bold text-[#0D1A12] text-center">لماذا تحجز استشارتك الآن؟</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-[#0D1A12]">احصل على الوضوح</h3>
            <p className="text-sm text-slate-600">
              احصل على وضوح تام بشأن أهدافك القيادية والطريق لتحقيقها.
            </p>
          </div>
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-[#0D1A12]">تسريع النمو</h3>
            <p className="text-sm text-slate-600">
              تعلم كيف يمكن للكوتشينغ المنظم أن يسرع تطوير قيادتك.
            </p>
          </div>
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-[#0D1A12]">اعثر على ما يناسبك</h3>
            <p className="text-sm text-slate-600">
              اكتشف ما إذا كان الكوتشينغ مع الكوتش متعب بن ناصر هو التوافق الصحيح لاحتياجاتك.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-10 space-y-6">
        <div className="text-center space-y-3 mb-2">
          <h2 className="text-2xl font-bold text-[#0D1A12]">ابق على اتصال</h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            اشترك لتلقي رؤى القيادة ونصائح الكوتشينغ والتحديثات من MindShift Arabia.
          </p>
        </div>
        <NewsletterSignup isArabic={true} />
      </section>

      {/* Final CTA */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-16 sm:py-20 px-4 sm:px-8 text-center"
        style={{ background: '#0D1A12' }}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-[#F2EAD9] max-w-3xl mx-auto">هل أنت مستعد لتحويل قيادتك؟</h2>
        <p className="mt-4 text-base text-[#F2EAD9]/70 max-w-2xl mx-auto">
          لا تنتظر للاستثمار في تطوير قيادتك. احجز استشارتك المجانية اليوم.
        </p>
        <Link
          href="https://calendly.com/coach_moteib"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
          style={{ background: '#F5E6A3' }}
        >
          احجز استشارتك المجانية
        </Link>
      </section>
    </main>
  )
}
