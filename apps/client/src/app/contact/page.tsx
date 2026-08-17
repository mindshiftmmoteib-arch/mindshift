"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import NewsletterSignup from "@/components/NewsletterSignup"

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <main className="space-y-12 sm:space-y-16 relative">
      {/* Hero */}
      <section className="text-center space-y-4 px-2">
        <span className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a] transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          Get Started
        </span>
        <h1
          className={`uppercase leading-[0.95] text-[#0D1A12] transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5.5vw, 4rem)' }}
        >
          Book Your Free Consultation
        </h1>
        <p className={`mx-auto max-w-3xl text-base sm:text-lg text-slate-600 px-2 transition-all duration-1000 delay-300 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          Take the first step towards transforming your leadership. Schedule a complimentary consultation with Moteib bin Nasser AlAjmi.
        </p>
      </section>

      {/* Main Content */}
      <section className="grid md:grid-cols-2 gap-4 sm:gap-6">
        {/* Calendly Embed */}
        <div className="rounded-[2rem] shadow-sm p-6 sm:p-8 space-y-6" style={{ background: '#0D1A12' }}>
          <div className="space-y-4">
            <h2
              className="uppercase text-[#F2EAD9]"
              style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2rem)' }}
            >
              Schedule Your Call
            </h2>
            <p className="text-base text-[#F2EAD9]/80">
              Click the button below to view available times and book your free 30-minute consultation call.
            </p>
            <ul className="space-y-2 text-sm text-[#F2EAD9]/90">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>30-minute complimentary session</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>Discuss your leadership goals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>Learn about coaching programs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>No obligation or commitment required</span>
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
            View Available Times
          </Link>

          <p className="text-xs text-[#F2EAD9]/50 text-center">
            You&apos;ll be redirected to Calendly to select your preferred date and time
          </p>
        </div>

        {/* What to Expect */}
        <div className="space-y-4 sm:space-y-6">
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-4">
            <h2
              className="uppercase text-[#0D1A12]"
              style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2rem)' }}
            >
              What to Expect
            </h2>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#0D1A12] flex items-center gap-2">
                  <span className="text-[#8a9b7a]">1.</span> Pre-Call Preparation
                </h3>
                <p className="text-sm text-slate-600">
                  After booking, you&apos;ll receive a confirmation email with a brief questionnaire to help us understand your goals and challenges.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#0D1A12] flex items-center gap-2">
                  <span className="text-[#8a9b7a]">2.</span> Discovery Session
                </h3>
                <p className="text-sm text-slate-600">
                  During our call, we&apos;ll discuss your leadership journey, current challenges, and aspirations. This is your time to ask questions and learn more about coaching.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#0D1A12] flex items-center gap-2">
                  <span className="text-[#8a9b7a]">3.</span> Program Recommendations
                </h3>
                <p className="text-sm text-slate-600">
                  Based on your needs, Moteib bin Nasser AlAjmi will recommend the program that best aligns with your goals and timeline.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#0D1A12] flex items-center gap-2">
                  <span className="text-[#8a9b7a]">4.</span> Next Steps
                </h3>
                <p className="text-sm text-slate-600">
                  If we&apos;re a good fit, we&apos;ll discuss enrollment options and next steps. There&apos;s no pressure—this is purely an exploratory conversation.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] p-6 sm:p-8 space-y-3" style={{ background: '#B9C9A8' }}>
            <h3 className="text-lg font-semibold text-[#0D1A12]">Have Questions?</h3>
            <p className="text-sm text-[#0D1A12]/80">
              If you&apos;d like to learn more before booking, feel free to explore our coaching programs or learn more about Moteib bin Nasser AlAjmi.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/programs"
                className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-white text-[#0D1A12] hover:brightness-95 transition-all"
              >
                View Programs
              </Link>
              <Link
                href="/coach"
                className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-white text-[#0D1A12] hover:brightness-95 transition-all"
              >
                About the Coach
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Book Now */}
      <section className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-10 space-y-8">
        <h2
          className="uppercase text-[#0D1A12] text-center"
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2rem)' }}
        >
          Why Book Your Consultation Now?
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-[#0D1A12]">Gain Clarity</h3>
            <p className="text-sm text-slate-600">
              Get crystal clear on your leadership goals and the path to achieve them.
            </p>
          </div>
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-[#0D1A12]">Accelerate Growth</h3>
            <p className="text-sm text-slate-600">
              Learn how structured coaching can fast-track your leadership development.
            </p>
          </div>
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-[#0D1A12]">Find Your Fit</h3>
            <p className="text-sm text-slate-600">
              Discover if coaching with Moteib bin Nasser AlAjmi is the right match for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-10 space-y-6">
        <div className="text-center space-y-3 mb-2">
          <h2
            className="uppercase text-[#0D1A12]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2rem)' }}
          >
            Stay Connected
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Subscribe to receive leadership insights, coaching tips, and updates from MindShift Arabia.
          </p>
        </div>
        <NewsletterSignup />
      </section>

      {/* Final CTA */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-16 sm:py-20 px-4 sm:px-8 text-center"
        style={{ background: '#0D1A12' }}
      >
        <h2
          className="max-w-3xl mx-auto text-[#F2EAD9]"
          style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}
        >
          Ready to transform your leadership?
        </h2>
        <p className="mt-4 text-base text-[#F2EAD9]/70 max-w-2xl mx-auto">
          Don&apos;t wait to invest in your leadership development. Book your free consultation today.
        </p>
        <Link
          href="https://calendly.com/coach_moteib"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
          style={{ background: '#F5E6A3' }}
        >
          Book Your Free Consultation
        </Link>
      </section>
    </main>
  )
}
