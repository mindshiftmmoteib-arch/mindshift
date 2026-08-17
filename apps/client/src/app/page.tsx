"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <main className="space-y-12 sm:space-y-16 relative">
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
            className="uppercase leading-[0.95] tracking-tight text-[#F2EAD9]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          >
            Balance is a
            <br />
            leadership skill.
          </h1>
          <p
            className="mt-5 max-w-2xl mx-auto text-lg sm:text-2xl text-[#F2EAD9]/90"
            style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic' }}
          >
            And it starts with a choice, guided by Moteib bin Nasser AlAjmi.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
              style={{ background: '#F5E6A3' }}
              aria-label="Book Your Call"
            >
              Book Your Call
            </Link>
            <Link
              href="/programs"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
              aria-label="View Programs"
            >
              View Programs
            </Link>
          </div>
        </div>
      </section>

      {/* About Coach */}
      <section className="grid md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        <div className="md:col-span-2 rounded-[2rem] bg-white shadow-sm p-6 sm:p-10 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
            Why We Exist
          </span>
          <h2
            className="uppercase leading-[0.95] text-[#0D1A12]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}
          >
            Meet Your Coach
          </h2>
          <p className="text-base sm:text-lg text-slate-800">
            <span className="font-semibold">Moteib bin Nasser AlAjmi</span> is a certified leadership coach from Saudi Arabia with a proven track record of helping managers transform their leadership style and build balanced, successful lives.
          </p>
          <p className="text-base sm:text-lg text-slate-600">
            With years of experience in leadership development and a deep understanding of the challenges facing modern managers, he combines practical strategies with personalized guidance to help you achieve sustainable growth.
          </p>
          <Link
            href="/coach"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
            style={{ background: '#F5E6A3' }}
          >
            Learn more about Moteib
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="rounded-[2rem] shadow-sm p-6 sm:p-8 flex flex-col justify-center items-center text-center" style={{ background: '#B9C9A8' }}>
          <div className="relative w-28 h-28 mb-4 rounded-full overflow-hidden bg-white p-2 shadow-md">
            <Image
              src="/logo.png"
              alt="MINDSHIFT ARABIA Logo"
              fill
              sizes="112px"
              className="object-contain"
            />
          </div>
          <p
            className="text-lg text-[#0D1A12]"
            style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic' }}
          >
            Balance Minds. Build Futures.
          </p>
        </div>
      </section>

      {/* What You'll Achieve */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-14 sm:py-20 px-4 sm:px-8"
        style={{ background: '#0D1A12' }}
      >
        <div className="max-w-5xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B9C9A8]">
            The Outcomes
          </span>
          <h2
            className="uppercase text-[#F2EAD9] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            What You&apos;ll Achieve
          </h2>
          <p className="text-base sm:text-lg text-[#F2EAD9]/70 max-w-2xl mx-auto">
            Our coaching programs are designed to create lasting transformation in your leadership and life.
          </p>
        </div>
        <ul className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Clear Direction', body: 'Develop a clear vision for your leadership journey and career path.', bg: '#F5E6A3' },
            { title: 'Work-Life Balance', body: 'Build sustainable habits that support both professional and personal success.', bg: '#B9C9A8' },
            { title: 'Team Excellence', body: 'Learn to inspire, motivate, and develop high-performing teams.', bg: '#A9C2D1' },
            { title: 'Strategic Thinking', body: 'Enhance your decision-making and strategic planning capabilities.', bg: '#F0C9B8' },
            { title: 'Confident Communication', body: 'Master the art of clear, impactful communication at all levels.', bg: '#F5E6A3' },
            { title: 'Lasting Growth', body: 'Create sustainable change that continues long after coaching ends.', bg: '#B9C9A8' },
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
        <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
            The Method
          </span>
          <h2
            className="uppercase text-[#0D1A12] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}
          >
            Our Approach
          </h2>
          <p className="text-base text-slate-800">
            Every coaching journey is personalized to your unique challenges, goals, and context. We combine proven frameworks with practical tools you can apply immediately in your leadership role.
          </p>
          <p className="text-base text-slate-600">
            Through one-on-one sessions, actionable assignments, and ongoing support, you&apos;ll develop the skills and mindset needed to lead with confidence and balance.
          </p>
        </div>
        <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
            The Fit
          </span>
          <h2
            className="uppercase text-[#0D1A12] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}
          >
            Who It&apos;s For
          </h2>
          <p className="text-base text-slate-800">
            Our programs are ideal for managers and leaders who are committed to personal growth and want to create positive change in their teams and organizations.
          </p>
          <p className="text-base text-slate-600">
            Whether you&apos;re a new manager or an experienced executive, our coaching will meet you where you are and help you reach your full potential.
          </p>
        </div>
      </section>

      {/* Coaching Programs */}
      <section className="space-y-8 sm:space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
            Pick Your Path
          </span>
          <h2
            className="uppercase text-[#0D1A12] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Choose Your Coaching Journey
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Tailored leadership programs designed to meet you where you are and take you where you want to be.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {/* 6-Month Program */}
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h3
                className="uppercase text-[#0D1A12]"
                style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)' }}
              >
                6-Month Program
              </h3>
              <p className="text-sm text-slate-500">Foundation Building</p>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Core leadership fundamentals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Self-awareness development</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Communication skills mastery</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Work-life balance strategies</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Bi-weekly coaching sessions</span>
              </li>
            </ul>
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
            >
              Get Started
            </Link>
          </div>

          {/* 9-Month Program */}
          <div className="rounded-[2rem] shadow-lg p-6 sm:p-8 space-y-5 relative" style={{ background: '#0D1A12' }}>
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1.5 rounded-full text-[#0D1A12]"
              style={{ background: '#F5E6A3' }}
            >
              MOST POPULAR
            </div>
            <div className="space-y-1">
              <h3
                className="uppercase text-[#F2EAD9]"
                style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)' }}
              >
                9-Month Program
              </h3>
              <p className="text-sm text-[#F2EAD9]/60">Advanced Development</p>
            </div>
            <ul className="space-y-2 text-sm text-[#F2EAD9]/90">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>Everything in 6-month program</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>Advanced team dynamics</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>Conflict resolution mastery</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>Strategic decision-making</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#F5E6A3]">✓</span>
                <span>Weekly coaching sessions</span>
              </li>
            </ul>
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#F5E6A3' }}
            >
              Get Started
            </Link>
          </div>

          {/* 12-Month Program */}
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h3
                className="uppercase text-[#0D1A12]"
                style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)' }}
              >
                12-Month Program
              </h3>
              <p className="text-sm text-slate-500">Complete Transformation</p>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Everything in 9-month program</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Strategic leadership mastery</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Organizational change management</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Executive presence development</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#8a9b7a]">✓</span>
                <span>Priority coaching & support</span>
              </li>
            </ul>
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] rounded-[2.5rem] py-16 sm:py-24 px-4 sm:px-8 text-center"
        style={{ background: '#0D1A12' }}
      >
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B9C9A8] mb-4">
          It Looks Like This
        </span>
        <h2
          className="max-w-3xl mx-auto text-[#F2EAD9] leading-[1.1]"
          style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic', fontSize: 'clamp(1.75rem, 4.5vw, 3rem)' }}
        >
          Ready to transform your leadership?
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#F2EAD9]/70 max-w-xl mx-auto">
          Book your complimentary consultation call today and discover how coaching can help you build the balanced, successful life you deserve.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="https://calendly.com/coach_moteib"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#F5E6A3' }}
            aria-label="Book Your Call"
          >
            Book Your Call
          </Link>
          <Link
            href="/programs"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-[#0D1A12] shadow-lg hover:brightness-105 transition-all"
            style={{ background: '#B9C9A8' }}
            aria-label="View All Programs"
          >
            View All Programs
          </Link>
        </div>
      </section>
    </main>
  )
}
