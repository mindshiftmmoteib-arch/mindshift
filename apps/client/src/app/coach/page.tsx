"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import CoverFlow from "@/components/CoverFlow"

export default function CoachPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const certificates = [
    {
      title: "Stakeholder Centered Coaching",
      image: "/1.png",
      alt: "Stakeholder Centered Coaching Certificate"
    },
    {
      title: "Essentials of Coaching",
      image: "/2.png",
      alt: "INSEAD Essentials of Coaching Certificate"
    },
    {
      title: "Leading in a Transforming World",
      image: "/3.png",
      alt: "INSEAD Leading in a Transforming World Certificate"
    }
  ]

  return (
    <main className="space-y-12 sm:space-y-16 relative">
      {/* Hero Section */}
      <section className="text-center space-y-6 px-2">
        <div className={`transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-lg ring-4 ring-white">
            <Image
              src="/Design sans titre (1).png"
              alt="Moteib bin Nasser AlAjmi"
              fill
              sizes="192px"
              className="object-cover"
              priority
            />
          </div>
          <h1
            className="uppercase leading-[0.95] text-[#0D1A12]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Moteib bin Nasser AlAjmi
          </h1>
          <p
            className="text-lg sm:text-xl mt-3 text-[#0D1A12]/80"
            style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic' }}
          >
            Certified Leadership Coach | Saudi Arabia
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="grid md:grid-cols-2 gap-4 sm:gap-6">
        <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
            The Story
          </span>
          <h2
            className="uppercase text-[#0D1A12] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}
          >
            About Moteib
          </h2>
          <p className="text-base text-slate-800 leading-relaxed">
            Moteib bin Nasser AlAjmi is a certified leadership coach based in Saudi Arabia, dedicated to helping managers and leaders build balanced, successful lives while achieving their professional goals.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            With a deep understanding of the unique challenges facing leaders in today&apos;s fast-paced world, Moteib bin Nasser AlAjmi brings a practical, results-oriented approach to leadership development. His coaching philosophy centers on creating sustainable change that extends beyond professional success to encompass personal fulfillment and well-being.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            Having worked with managers across various industries and organizational levels, Moteib bin Nasser AlAjmi has developed a proven methodology that combines evidence-based practices with culturally relevant insights tailored to the Saudi Arabian and Middle Eastern context.
          </p>
        </div>

        <div className="rounded-[2rem] shadow-sm p-6 sm:p-8 space-y-4" style={{ background: '#B9C9A8' }}>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#0D1A12]/60">
            The Belief
          </span>
          <h2
            className="uppercase text-[#0D1A12] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}
          >
            Coaching Philosophy
          </h2>
          <p
            className="text-lg text-[#0D1A12]"
            style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic' }}
          >
            &ldquo;True leadership isn&apos;t about achieving more at the expense of your well-being. It&apos;s about building a balanced life where professional excellence and personal fulfillment coexist.&rdquo;
          </p>
          <p className="text-base text-[#0D1A12]/80 leading-relaxed">
            Moteib bin Nasser AlAjmi believes that the most effective leaders are those who:
          </p>
          <ul className="space-y-2 text-base text-[#0D1A12]/80">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-[#0D1A12]">•</span>
              <span>Lead with authenticity and self-awareness</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-[#0D1A12]">•</span>
              <span>Prioritize sustainable practices over short-term gains</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-[#0D1A12]">•</span>
              <span>Develop others while continuously growing themselves</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-[#0D1A12]">•</span>
              <span>Balance ambition with well-being</span>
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
            The Skillset
          </span>
          <h2
            className="uppercase text-[#F2EAD9] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Areas of Expertise
          </h2>
        </div>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Leadership Development', body: 'Building core leadership competencies and executive presence', bg: '#F5E6A3' },
            { title: 'Team Performance', body: 'Creating high-performing, cohesive teams that deliver results', bg: '#B9C9A8' },
            { title: 'Work-Life Integration', body: 'Achieving sustainable balance between professional and personal life', bg: '#A9C2D1' },
            { title: 'Strategic Thinking', body: 'Developing long-term vision and effective decision-making skills', bg: '#F0C9B8' },
            { title: 'Communication Mastery', body: 'Enhancing interpersonal skills and influential communication', bg: '#F5E6A3' },
            { title: 'Change Management', body: 'Leading organizational transformation with confidence', bg: '#B9C9A8' },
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
            Verified
          </span>
          <h2
            className="uppercase text-[#0D1A12] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Credentials &amp; Certifications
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
          Next Step
        </span>
        <h2
          className="max-w-3xl mx-auto text-[#F2EAD9] leading-[1.1]"
          style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontSize: 'clamp(1.75rem, 4.5vw, 3rem)' }}
        >
          Ready to start your leadership journey?
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#F2EAD9]/70 max-w-xl mx-auto">
          Book a complimentary consultation call to discuss your goals and discover how coaching can help you achieve them.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="https://calendly.com/coach_moteib"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#F5E6A3' }}
          >
            Book Your Free Consultation
          </Link>
          <Link
            href="/programs"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#B9C9A8' }}
          >
            View Coaching Programs
          </Link>
        </div>
      </section>
    </main>
  )
}

