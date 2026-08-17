"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Tajawal } from "next/font/google"
import CoverFlow from "@/components/CoverFlow"

const tajawal = Tajawal({
  weight: ['400', '700'],
  subsets: ["arabic"],
  display: 'swap',
  preload: true,
})

export default function CoachPageArabic() {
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

  const certificates = [
    {
      title: "الكوتشينغ المتمركز حول أصحاب المصلحة",
      image: "/1.png",
      alt: "شهادة الكوتشينغ المتمركز حول أصحاب المصلحة"
    },
    {
      title: "أساسيات الكوتشينغ",
      image: "/2.png",
      alt: "شهادة أساسيات الكوتشينغ من إنسياد"
    },
    {
      title: "القيادة في عالم متحول",
      image: "/3.png",
      alt: "شهادة القيادة في عالم متحول من إنسياد"
    }
  ]

  return (
    <main className={`space-y-12 sm:space-y-16 relative ${tajawal.className}`}>
      {/* Hero Section */}
      <section className="text-center space-y-6 px-2">
        <div className={`transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-lg ring-4 ring-white">
            <Image
              src="/Design sans titre (1).png"
              alt="الكوتش متعب بن ناصر العجمي"
              fill
              sizes="192px"
              className="object-cover"
              priority
            />
          </div>
          <h1
            className="leading-[1.1] text-[#0D1A12]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            الكوتش متعب بن ناصر العجمي
          </h1>
          <p
            className="text-lg sm:text-xl mt-3 text-[#0D1A12]/80"
            style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic' }}
          >
            مدرب قيادة معتمد | المملكة العربية السعودية
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="grid md:grid-cols-2 gap-4 sm:gap-6">
        <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
            القصة
          </span>
          <h2
            className="text-[#0D1A12] leading-[1.1]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}
          >
            عن الكوتش متعب بن ناصر
          </h2>
          <p className="text-base text-slate-800 leading-relaxed">
            الكوتش متعب بن ناصر العجمي هو مدرب قيادة معتمد من المملكة العربية السعودية، مكرس لمساعدة المديرين والقادة على بناء حياة متوازنة وناجحة مع تحقيق أهدافهم المهنية.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            بفهم عميق للتحديات الفريدة التي تواجه القادة في عالم اليوم سريع الوتيرة، يجلب الكوتش متعب بن ناصر نهجًا عمليًا موجهًا نحو النتائج في تطوير القيادة. تتمحور فلسفة الكوتشينغ الخاصة به حول خلق تغيير مستدام يمتد إلى ما وراء النجاح المهني ليشمل الإشباع الشخصي والرفاهية.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            بعد عمله مع مديرين عبر مختلف الصناعات والمستويات التنظيمية، طور الكوتش متعب بن ناصر منهجية مثبتة تجمع بين الممارسات القائمة على الأدلة والرؤى ذات الصلة الثقافية المصممة خصيصًا للسياق السعودي والشرق أوسطي.
          </p>
        </div>

        <div className="rounded-[2rem] shadow-sm p-6 sm:p-8 space-y-4" style={{ background: '#B9C9A8' }}>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0D1A12]/60">
            الإيمان
          </span>
          <h2
            className="text-[#0D1A12] leading-[1.1]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}
          >
            فلسفة الكوتشينغ
          </h2>
          <p
            className="text-lg text-[#0D1A12]"
            style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic' }}
          >
            &ldquo;القيادة الحقيقية ليست في تحقيق المزيد على حساب رفاهيتك. إنها في بناء حياة متوازنة حيث يتعايش التميز المهني والإشباع الشخصي.&rdquo;
          </p>
          <p className="text-base text-[#0D1A12]/80 leading-relaxed">
            يؤمن الكوتش متعب بن ناصر بأن القادة الأكثر فعالية هم أولئك الذين:
          </p>
          <ul className="space-y-2 text-base text-[#0D1A12]/80">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-[#0D1A12]">•</span>
              <span>يقودون بأصالة ووعي ذاتي</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-[#0D1A12]">•</span>
              <span>يعطون الأولوية للممارسات المستدامة على المكاسب قصيرة الأجل</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-[#0D1A12]">•</span>
              <span>يطورون الآخرين بينما ينمون باستمرار</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-[#0D1A12]">•</span>
              <span>يوازنون بين الطموح والرفاهية</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Expertise Areas */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-14 sm:py-20 px-4 sm:px-8"
        style={{ background: '#0D1A12' }}
      >
        <div className="max-w-5xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B9C9A8]">
            المهارات
          </span>
          <h2
            className="text-[#F2EAD9] leading-[1.1]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            مجالات الخبرة
          </h2>
        </div>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'تطوير القيادة', body: 'بناء الكفاءات القيادية الأساسية والحضور التنفيذي', bg: '#F5E6A3' },
            { title: 'أداء الفريق', body: 'إنشاء فرق عالية الأداء ومتماسكة تحقق النتائج', bg: '#B9C9A8' },
            { title: 'التكامل بين العمل والحياة', body: 'تحقيق توازن مستدام بين الحياة المهنية والشخصية', bg: '#A9C2D1' },
            { title: 'التفكير الاستراتيجي', body: 'تطوير الرؤية طويلة الأمد ومهارات اتخاذ القرارات الفعالة', bg: '#F0C9B8' },
            { title: 'إتقان التواصل', body: 'تعزيز المهارات الشخصية والتواصل المؤثر', bg: '#F5E6A3' },
            { title: 'إدارة التغيير', body: 'قيادة التحول التنظيمي بثقة', bg: '#B9C9A8' },
          ].map((item) => (
            <div key={item.title} className="rounded-[1.5rem] p-5 sm:p-6" style={{ background: item.bg }}>
              <h3 className="text-base sm:text-lg font-bold text-[#0D1A12] mb-1.5">{item.title}</h3>
              <p className="text-sm sm:text-base text-[#0D1A12]/80">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Credentials & Certifications */}
      <section className="space-y-6">
        <div className="text-center space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
            موثّق
          </span>
          <h2
            className="text-[#0D1A12] leading-[1.1]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            الشهادات والمؤهلات
          </h2>
        </div>
        <CoverFlow certificates={certificates} />
      </section>

      {/* CTA Section */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-16 sm:py-24 px-4 sm:px-8 text-center"
        style={{ background: '#0D1A12' }}
      >
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B9C9A8] mb-4">
          الخطوة التالية
        </span>
        <h2
          className="max-w-3xl mx-auto text-[#F2EAD9] leading-[1.2]"
          style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontSize: 'clamp(1.75rem, 4.5vw, 3rem)' }}
        >
          هل أنت مستعد لبدء رحلتك القيادية؟
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#F2EAD9]/70 max-w-xl mx-auto">
          احجز مكالمة استشارية مجانية لمناقشة أهدافك واكتشاف كيف يمكن للكوتشينغ أن يساعدك على تحقيقها.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="https://calendly.com/coach_moteib"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#F5E6A3' }}
          >
            احجز استشارتك المجانية
          </Link>
          <Link
            href="/ar/programs"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#B9C9A8' }}
          >
            عرض برامج الكوتشينغ
          </Link>
        </div>
      </section>
    </main>
  )
}

