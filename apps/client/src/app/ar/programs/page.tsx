"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Tajawal } from "next/font/google"

const tajawal = Tajawal({
  weight: ['400', '500', '700'],
  subsets: ["arabic"],
  display: 'swap',
})

export default function ProgramsPageArabic() {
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
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
          اختر مسارك
        </span>
        <h1 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0D1A12] transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          برامج الكوتشينغ القيادي
        </h1>
        <p className={`mx-auto max-w-3xl text-base sm:text-lg text-slate-600 px-2 transition-all duration-1000 delay-300 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          اختر البرنامج الذي يناسب رحلتك القيادية. جميع البرامج مخصصة لأهدافك وتحدياتك الفريدة.
        </p>
      </section>

      {/* Programs Comparison */}
      <section className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {/* 6-Month Program */}
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0D1A12]">برنامج 6 أشهر</h2>
              <p className="text-sm font-semibold text-[#8a9b7a]">بناء الأساسيات</p>
              <p className="text-sm text-slate-600">
                مثالي للمديرين الجدد أو أولئك الذين يتطلعون إلى تعزيز أساسيات قيادتهم.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-[#0D1A12]">ما الذي ستتعلمه</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>أساسيات القيادة الجوهرية:</strong> المهارات الأساسية التي يحتاجها كل قائد</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>تطوير الوعي الذاتي:</strong> فهم نقاط قوتك ومجالات نموك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>إتقان مهارات التواصل:</strong> تقنيات تواصل واضحة وفعالة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>استراتيجيات التوازن بين العمل والحياة:</strong> مناهج مستدامة لإدارة الحياة المهنية والشخصية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>إدارة الوقت:</strong> أنظمة تحديد الأولويات والإنتاجية</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#0D1A12]/10">
              <h3 className="text-sm font-semibold text-[#0D1A12]">هيكل البرنامج</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• جلسات كوتشينغ فردية عبر الإنترنت كل أسبوعين (30 دقيقة)</li>
                <li>• 25 جلسة إجمالاً</li>
                <li>• دعم عبر البريد الإلكتروني بين الجلسات</li>
                <li>• خطط عمل شخصية</li>
                <li>• تقييمات التقدم</li>
              </ul>
            </div>

            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
            >
              احجز استشارة مجانية
            </Link>
          </div>

          {/* 9-Month Program */}
          <div className="rounded-[2rem] shadow-lg p-6 sm:p-8 space-y-6 relative" style={{ background: '#0D1A12' }}>
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1.5 rounded-full text-[#0D1A12]"
              style={{ background: '#F5E6A3' }}
            >
              الأكثر شعبية
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F2EAD9]">برنامج 9 أشهر</h2>
              <p className="text-sm font-semibold text-[#F5E6A3]">التطوير المتقدم</p>
              <p className="text-sm text-[#F2EAD9]/70">
                مثالي للمديرين المستعدين للارتقاء بقيادتهم إلى المستوى التالي وبناء فرق عالية الأداء.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-[#F2EAD9]">ما الذي ستتعلمه</h3>
              <ul className="space-y-2 text-sm text-[#F2EAD9]/90">
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>كل ما في برنامج 6 أشهر</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>ديناميكيات الفريق المتقدمة:</strong> بناء وقيادة فرق عالية الأداء</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>إتقان حل النزاعات:</strong> التعامل مع المحادثات الصعبة بثقة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>اتخاذ القرارات الاستراتيجية:</strong> إطار عمل لاتخاذ قرارات أفضل وأسرع</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>الذكاء العاطفي:</strong> القيادة بالتعاطف والوعي</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>التفويض والتمكين:</strong> بناء فرق قادرة ومستقلة</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-4 border-t border-white/10">
              <h3 className="text-sm font-semibold text-[#F2EAD9]">هيكل البرنامج</h3>
              <ul className="text-sm text-[#F2EAD9]/80 space-y-1">
                <li>• جلسات كوتشينغ فردية أسبوعية عبر الإنترنت (30 دقيقة)</li>
                <li>• 37 جلسة إجمالاً</li>
                <li>• دعم غير محدود عبر البريد الإلكتروني والرسائل</li>
                <li>• تقييمات قيادية مخصصة</li>
                <li>• مراجعات التقدم الفصلية</li>
              </ul>
            </div>

            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#F5E6A3' }}
            >
              احجز استشارة مجانية
            </Link>
          </div>

          {/* 12-Month Program */}
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0D1A12]">برنامج 12 شهر</h2>
              <p className="text-sm font-semibold text-[#8a9b7a]">التحول الكامل</p>
              <p className="text-sm text-slate-600">
                للقادة الملتزمين بالتحول الشامل وبناء إرث قيادي دائم.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-[#0D1A12]">ما الذي ستتعلمه</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>كل ما في برنامج 9 أشهر</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>إتقان القيادة الاستراتيجية:</strong> الرؤية والتخطيط طويل الأمد</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>إدارة التغيير التنظيمي:</strong> قيادة مبادرات التحول</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>تطوير الحضور التنفيذي:</strong> إبراز الاحترام وإلهام الثقة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>بناء الثقافة:</strong> إنشاء منظمات مزدهرة قائمة على القيم</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>قيادة الإرث:</strong> بناء تأثير مستدام يتجاوز فترة خدمتك</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#0D1A12]/10">
              <h3 className="text-sm font-semibold text-[#0D1A12]">هيكل البرنامج</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• جلسات كوتشينغ فردية أسبوعية عبر الإنترنت (30 دقيقة)</li>
                <li>• 50 جلسة إجمالاً</li>
                <li>• دعم ذو أولوية على مدار الساعة</li>
                <li>• تقييمات ملاحظات 360 درجة</li>
                <li>• جلسات تخطيط استراتيجي فصلية</li>
                <li>• جلسات خبراء ضيوف حول مواضيع محددة</li>
              </ul>
            </div>

            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
            >
              احجز استشارة مجانية
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 overflow-x-auto">
        <h2 className="text-2xl font-bold text-[#0D1A12] mb-6">مقارنة البرامج</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-[#0D1A12]/10">
              <th className="text-right py-3 px-2 font-semibold text-[#0D1A12]">الميزة</th>
              <th className="text-center py-3 px-2 font-semibold text-[#0D1A12]">6 أشهر</th>
              <th className="text-center py-3 px-2 font-semibold text-[#0D1A12] rounded-t-xl" style={{ background: '#F5E6A3' }}>9 أشهر</th>
              <th className="text-center py-3 px-2 font-semibold text-[#0D1A12]">12 شهر</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">جلسات الكوتشينغ الفردية</td>
              <td className="text-center py-3 px-2">25 جلسة عبر الإنترنت (30 دقيقة)</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>37 جلسة عبر الإنترنت (30 دقيقة)</td>
              <td className="text-center py-3 px-2">50 جلسة عبر الإنترنت (30 دقيقة)</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">تكرار الجلسات</td>
              <td className="text-center py-3 px-2">كل أسبوعين</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>أسبوعي</td>
              <td className="text-center py-3 px-2">أسبوعي</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">دعم البريد الإلكتروني</td>
              <td className="text-center py-3 px-2">✓</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>✓</td>
              <td className="text-center py-3 px-2">✓</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">دعم غير محدود عبر الرسائل</td>
              <td className="text-center py-3 px-2">—</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>✓</td>
              <td className="text-center py-3 px-2">✓</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">تقييمات القيادة</td>
              <td className="text-center py-3 px-2">أساسي</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>متقدم</td>
              <td className="text-center py-3 px-2">360 درجة</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">دعم ذو أولوية</td>
              <td className="text-center py-3 px-2">—</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>—</td>
              <td className="text-center py-3 px-2">✓</td>
            </tr>
            <tr>
              <td className="py-3 px-2">جلسات خبراء ضيوف</td>
              <td className="text-center py-3 px-2">—</td>
              <td className="text-center py-3 px-2 rounded-b-xl" style={{ background: '#F5E6A3' }}>—</td>
              <td className="text-center py-3 px-2">✓</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Core Leadership Fundamentals Section */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-14 sm:py-20 px-4 sm:px-8"
        style={{ background: '#0D1A12' }}
      >
        <div className="max-w-5xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F2EAD9]">أساسيات القيادة الجوهرية</h2>
          <p className="text-base text-[#F2EAD9]/70 max-w-3xl mx-auto">
            نهجنا الكوتشي مبني على مبادئ أساسية تساعد الكوتشيز على التطور ليصبحوا قادة فعالين ومتوازنين. هذه الأساسيات الجوهرية مدمجة في جميع برامجنا.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'تعزيز الوعي الذاتي',
              bg: '#F5E6A3',
              body: 'مساعدة الكوتشيز على تطوير وعي ذاتي أعمق من خلال فهم نقاط قوتهم وضعفهم وأسلوب قيادتهم وتأثيرهم على الآخرين. من خلال التقييمات وتمارين التأمل والملاحظات، يتعلم الكوتشيز التعرف على أنماطهم ومحفزاتهم ونقاط العمى لديهم.',
              points: [
                'تحديد نقاط القوة القيادية الشخصية ومجالات النمو',
                'فهم المحفزات العاطفية والاستجابات',
                'إدراك التأثير على ديناميكيات الفريق والأداء',
              ],
            },
            {
              title: 'التوازن بين العمل والحياة',
              bg: '#B9C9A8',
              body: 'مساعدة الكوتشيز على تحقيق توازن مستدام بين العمل والحياة من خلال وضع الحدود والأولويات بفعالية وإنشاء أنظمة تدعم التميز المهني والرفاهية الشخصية. تعلم القيادة دون التضحية بصحتك أو علاقاتك أو سعادتك.',
              points: [
                'وضع حدود صحية والحفاظ عليها',
                'تطوير عادات عمل مستدامة وروتينات',
                'دمج الأولويات الشخصية مع الأهداف المهنية',
              ],
            },
            {
              title: 'تحديد الأهداف',
              bg: '#A9C2D1',
              body: 'مساعدة الكوتشيز على تحديد ووضوح أهدافهم من خلال تمارين منظمة وتأمل عميق. التمييز بين ما تعتقد أنك تريده وما يهمك حقًا، وإنشاء أهداف واضحة وذات معنى تتماشى مع قيمك ورؤيتك.',
              points: [
                'توضيح الطموحات الشخصية والمهنية',
                'محاذاة الأهداف مع القيم الأساسية والغرض',
                'وضع أهداف ذكية تلهم العمل',
              ],
            },
            {
              title: 'التغلب على معضلات القيادة',
              bg: '#F0C9B8',
              body: 'مساعدة الكوتشيز على التنقل في معضلات القيادة المعقدة والمواقف الصعبة بثقة. تطوير أطر لاتخاذ القرارات وحل النزاعات وإدارة الأولويات المتعارضة. تعلم اتخاذ قرارات صعبة مع الحفاظ على العلاقات والنزاهة.',
              points: [
                'التنقل في القرارات الصعبة والمقايضات',
                'حل النزاعات وإدارة توترات الفريق',
                'التعامل مع توقعات أصحاب المصلحة المتعارضة',
              ],
            },
            {
              title: 'التخطيط القابل للتنفيذ',
              bg: '#F5E6A3',
              body: 'مساعدة الكوتشيز على وضع خطط قابلة للتنفيذ لتحقيق أهدافهم. تحويل الطموحات إلى خطوات ملموسة مع الجداول الزمنية والمعالم وقياسات المساءلة. تعلم تقسيم الأهداف الكبيرة إلى إجراءات قابلة للإدارة وتتبع التقدم بفعالية.',
              points: [
                'إنشاء خطط عمل خطوة بخطوة مع معالم واضحة',
                'إنشاء أنظمة مساءلة وفحوصات',
                'تكييف الخطط بناءً على التقدم والظروف المتغيرة',
              ],
              extra: 'md:col-span-2 lg:col-span-1',
            },
          ].map((item) => (
            <div key={item.title} className={`rounded-[1.5rem] p-5 sm:p-6 space-y-3 ${item.extra ?? ''}`} style={{ background: item.bg }}>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D1A12]">{item.title}</h3>
              <p className="text-sm text-[#0D1A12]/80 leading-relaxed">{item.body}</p>
              <ul className="text-sm text-[#0D1A12]/80 space-y-1.5 mt-3">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1 text-[#0D1A12]/50">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mt-8 p-5 sm:p-6 rounded-[1.5rem] bg-white/5 border border-white/10">
          <p className="text-sm text-[#F2EAD9]/80 leading-relaxed">
            <strong className="text-[#F2EAD9]">كيف يعمل:</strong> هذه الأساسيات الجوهرية منسوجة في جميع جلسات الكوتشينغ. سيعمل الكوتش معك لتقييم موقعك في كل مجال، وتحديد التحديات المحددة، وتطوير استراتيجيات شخصية لتعزيز أساس قيادتك. كل جلسة تبني على السابقة، مما يخلق رحلة تطوير شاملة.
          </p>
        </div>
      </section>

      {/* Investment Section */}
      <section className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-10 text-center space-y-5">
        <h2 className="text-2xl font-bold text-[#0D1A12]">هل أنت مستعد للاستثمار في قيادتك؟</h2>
        <p className="text-base text-slate-600 max-w-2xl mx-auto">
          يتضمن كل برنامج كوتشينغ شخصيًا واستراتيجيات قابلة للتنفيذ ودعمًا مستمرًا. احجز استشارة مجانية لمناقشة البرنامج المناسب لك.
        </p>
        <Link
          href="https://calendly.com/coach_moteib"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all shadow-lg"
          style={{ background: '#F5E6A3' }}
        >
          جدولة استشارة مجانية
        </Link>
      </section>
    </main>
  )
}
