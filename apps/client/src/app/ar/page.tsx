"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Tajawal } from "next/font/google"

const tajawal = Tajawal({
  weight: ['400', '500', '700', '800'],
  subsets: ["arabic"],
  display: 'swap',
  preload: true,
})

export default function ArabicLandingPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    // Set RTL direction on html element
    document.documentElement.setAttribute('dir', 'rtl')
    document.documentElement.setAttribute('lang', 'ar')

    return () => {
      // Reset to LTR when leaving
      document.documentElement.setAttribute('dir', 'ltr')
      document.documentElement.setAttribute('lang', 'en')
    }
  }, [])

  return (
    <main className={`space-y-12 sm:space-y-16 relative ${tajawal.className}`}>
      {/* Hero */}
      <section className="relative w-screen mx-[calc(50%-50vw)] -mt-[84px] sm:-mt-[92px] min-h-[85vh] sm:min-h-[90vh] flex items-end overflow-hidden rounded-b-[2.5rem] sm:rounded-b-[3rem]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          poster="/hero-banner.png"
        >
          <source src="/hero-video.webm" type="video/webm" />
        </video>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(13,26,18,0.05) 0%, rgba(13,26,18,0.05) 40%, rgba(13,26,18,0.75) 100%)' }}
        />

        <div
          className={`relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 pb-14 sm:pb-20 text-center transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1
            className="leading-[1.05] tracking-tight text-[#F2EAD9] font-extrabold"
            style={{ fontSize: 'clamp(2.25rem, 6.5vw, 4.75rem)' }}
          >
            التوازن مهارة قيادية.
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-lg sm:text-2xl text-[#F2EAD9]/90 italic font-medium">
            وكل شيء يبدأ باختيار، بصحبة الكوتش متعب بن ناصر العجمي.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
              style={{ background: '#F5E6A3' }}
              aria-label="احجز مكالمتك"
            >
              احجز مكالمتك
            </Link>
            <Link
              href="/ar/programs"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
              aria-label="عرض البرامج"
            >
              عرض البرامج
            </Link>
          </div>
        </div>
      </section>

      {/* About Coach */}
      <section className="grid md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        <div className="md:col-span-2 rounded-[2rem] bg-white shadow-sm p-6 sm:p-10 space-y-4 text-right">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] text-[#8a9b7a]">
            لماذا نحن هنا
          </span>
          <h2
            className="leading-[1.1] text-[#0D1A12] font-extrabold"
            style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)' }}
          >
            تعرّف على الكوتش
          </h2>
          <p className="text-base sm:text-lg text-slate-800">
            <span className="font-semibold">الكوتش متعب بن ناصر العجمي</span> هو مدرب قيادة معتمد من المملكة العربية السعودية يتمتع بسجل حافل في مساعدة المديرين على تحويل أسلوب قيادتهم وبناء حياة متوازنة وناجحة.
          </p>
          <p className="text-base sm:text-lg text-slate-600">
            بفضل سنوات من الخبرة في تطوير القيادة وفهم عميق للتحديات التي تواجه المديرين المعاصرين، يجمع الكوتش متعب بن ناصر بين الاستراتيجيات العملية والإرشاد الشخصي لمساعدتك على تحقيق نمو مستدام.
          </p>
          <Link
            href="/ar/coach"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
            style={{ background: '#F5E6A3' }}
          >
            اعرف المزيد عن الكوتش متعب بن ناصر
            <span aria-hidden="true">←</span>
          </Link>
        </div>
        <div className="rounded-[2rem] shadow-sm p-6 sm:p-8 flex flex-col justify-center items-center text-center" style={{ background: '#B9C9A8' }}>
          <div className="relative w-28 h-28 mb-4 rounded-full overflow-hidden bg-white p-2 shadow-md">
            <Image
              src="/logo.png"
              alt="شعار MINDSHIFT ARABIA"
              fill
              sizes="112px"
              className="object-contain"
            />
          </div>
          <p className="text-lg text-[#0D1A12] italic font-medium">
            توازن العقول. بناء المستقبل.
          </p>
        </div>
      </section>

      {/* What You'll Achieve */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-14 sm:py-20 px-4 sm:px-8"
        style={{ background: '#0D1A12' }}
      >
        <div className="max-w-5xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] text-[#B9C9A8]">
            النتائج
          </span>
          <h2
            className="text-[#F2EAD9] leading-[1.1] font-extrabold"
            style={{ fontSize: 'clamp(1.85rem, 4.5vw, 3rem)' }}
          >
            ما الذي ستحققه
          </h2>
          <p className="text-base sm:text-lg text-[#F2EAD9]/70 max-w-2xl mx-auto">
            برامجنا الكوتشية مصممة لخلق تحول دائم في قيادتك وحياتك.
          </p>
        </div>
        <ul className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-right">
          {[
            { title: 'اتجاه واضح', body: 'تطوير رؤية واضحة لرحلتك القيادية ومسارك المهني.', bg: '#F5E6A3' },
            { title: 'توازن بين العمل والحياة', body: 'بناء عادات مستدامة تدعم النجاح المهني والشخصي.', bg: '#B9C9A8' },
            { title: 'تميّز الفريق', body: 'تعلّم كيفية إلهام وتحفيز وتطوير فرق عالية الأداء.', bg: '#A9C2D1' },
            { title: 'تفكير استراتيجي', body: 'تعزيز قدراتك في اتخاذ القرارات والتخطيط الاستراتيجي.', bg: '#F0C9B8' },
            { title: 'تواصل واثق', body: 'إتقان فن التواصل الواضح والمؤثر على جميع المستويات.', bg: '#F5E6A3' },
            { title: 'نمو دائم', body: 'خلق تغيير مستدام يستمر لفترة طويلة بعد انتهاء الكوتشينغ.', bg: '#B9C9A8' },
          ].map((item) => (
            <li key={item.title} className="rounded-[1.5rem] p-5 sm:p-6" style={{ background: item.bg }}>
              <span className="block font-bold text-base sm:text-lg mb-1.5 text-[#0D1A12]">{item.title}</span>
              <span className="text-sm sm:text-base text-[#0D1A12]/80">{item.body}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Coaching Approach */}
      <section className="grid md:grid-cols-2 gap-4 sm:gap-6">
        <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-3 text-right">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] text-[#8a9b7a]">
            المنهجية
          </span>
          <h2
            className="text-[#0D1A12] leading-[1.1] font-extrabold"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}
          >
            منهجنا
          </h2>
          <p className="text-base text-slate-800">
            كل رحلة كوتشينغ مخصصة لتحدياتك وأهدافك وسياقك الفريد. نجمع بين الأطر المجربة والأدوات العملية التي يمكنك تطبيقها فورًا في دورك القيادي.
          </p>
          <p className="text-base text-slate-600">
            من خلال جلسات فردية، ومهام قابلة للتنفيذ، ودعم مستمر، ستطور المهارات والعقلية اللازمة للقيادة بثقة وتوازن.
          </p>
        </div>
        <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-3 text-right">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] text-[#8a9b7a]">
            الفئة المستهدفة
          </span>
          <h2
            className="text-[#0D1A12] leading-[1.1] font-extrabold"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}
          >
            لمن هذا البرنامج
          </h2>
          <p className="text-base text-slate-800">
            برامجنا مثالية للمديرين والقادة الملتزمين بالنمو الشخصي والراغبين في إحداث تغيير إيجابي في فرقهم ومؤسساتهم.
          </p>
          <p className="text-base text-slate-600">
            سواء كنت مديرًا جديدًا أو مديرًا تنفيذيًا ذا خبرة، سيلبي الكوتشينغ احتياجاتك ويساعدك على الوصول إلى إمكاناتك الكاملة.
          </p>
        </div>
      </section>

      {/* Coaching Programs */}
      <section className="space-y-8 sm:space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] text-[#8a9b7a]">
            اختر مسارك
          </span>
          <h2
            className="text-[#0D1A12] leading-[1.1] font-extrabold"
            style={{ fontSize: 'clamp(1.85rem, 4.5vw, 3rem)' }}
          >
            اختر رحلتك الكوتشية
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            برامج قيادية مصممة خصيصًا لتلبية احتياجاتك وتحقيق أهدافك.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {/* 6-Month Program */}
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-5 text-right">
            <div className="space-y-1">
              <h3
                className="text-[#0D1A12] font-extrabold"
                style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.5rem)' }}
              >
                برنامج 6 أشهر
              </h3>
              <p className="text-sm text-slate-500">بناء الأساسيات</p>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>أساسيات القيادة الجوهرية</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>تطوير الوعي الذاتي</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>إتقان مهارات التواصل</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>استراتيجيات التوازن بين العمل والحياة</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>جلسات كوتشينغ كل أسبوعين</span>
              </li>
            </ul>
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
            >
              ابدأ الآن
            </Link>
          </div>

          {/* 9-Month Program */}
          <div className="rounded-[2rem] shadow-lg p-6 sm:p-8 space-y-5 relative text-right" style={{ background: '#0D1A12' }}>
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1.5 rounded-full text-[#0D1A12] whitespace-nowrap"
              style={{ background: '#F5E6A3' }}
            >
              الأكثر شعبية
            </div>
            <div className="space-y-1">
              <h3
                className="text-[#F2EAD9] font-extrabold"
                style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.5rem)' }}
              >
                برنامج 9 أشهر
              </h3>
              <p className="text-sm text-[#F2EAD9]/60">التطوير المتقدم</p>
            </div>
            <ul className="space-y-2 text-sm text-[#F2EAD9]/90">
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>كل ما في برنامج 6 أشهر</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>ديناميكيات الفريق المتقدمة</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>إتقان حل النزاعات</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>اتخاذ القرارات الاستراتيجية</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>جلسات كوتشينغ أسبوعية</span>
              </li>
            </ul>
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#F5E6A3' }}
            >
              ابدأ الآن
            </Link>
          </div>

          {/* 12-Month Program */}
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-5 text-right">
            <div className="space-y-1">
              <h3
                className="text-[#0D1A12] font-extrabold"
                style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.5rem)' }}
              >
                برنامج 12 شهر
              </h3>
              <p className="text-sm text-slate-500">التحول الكامل</p>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>كل ما في برنامج 9 أشهر</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>إتقان القيادة الاستراتيجية</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>إدارة التغيير التنظيمي</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>تطوير الحضور التنفيذي</span>
              </li>
              <li className="flex items-start gap-2 flex-row-reverse text-right">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>دعم كوتشينغ مخصص وذو أولوية</span>
              </li>
            </ul>
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
            >
              ابدأ الآن
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-16 sm:py-24 px-4 sm:px-8 text-center"
        style={{ background: '#0D1A12' }}
      >
        <span className="inline-block text-xs font-semibold tracking-[0.15em] text-[#B9C9A8] mb-4">
          هكذا يبدو الأمر
        </span>
        <h2
          className="max-w-3xl mx-auto text-[#F2EAD9] leading-[1.3] italic font-medium"
          style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' }}
        >
          هل أنت مستعد لتحويل قيادتك؟
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#F2EAD9]/70 max-w-xl mx-auto">
          احجز مكالمتك الاستشارية المجانية اليوم واكتشف كيف يمكن للكوتشينغ أن يساعدك على بناء الحياة المتوازنة والناجحة التي تستحقها.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="https://calendly.com/coach_moteib"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#F5E6A3' }}
            aria-label="احجز مكالمتك"
          >
            احجز مكالمتك
          </Link>
          <Link
            href="/ar/programs"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#B9C9A8' }}
            aria-label="عرض جميع البرامج"
          >
            عرض جميع البرامج
          </Link>
        </div>
      </section>
    </main>
  )
}
