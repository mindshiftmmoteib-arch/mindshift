"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function ProgramsPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <main className="space-y-12 sm:space-y-16 relative">
      {/* Hero */}
      <section className="text-center space-y-4 px-2">
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9b7a]">
          Pick Your Path
        </span>
        <h1
          className={`uppercase leading-[0.95] text-[#0D1A12] transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2.25rem, 6vw, 4rem)' }}
        >
          Leadership Coaching Programs
        </h1>
        <p className={`mx-auto max-w-3xl text-base sm:text-lg text-slate-600 px-2 transition-all duration-1000 delay-300 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          Choose the program that fits your leadership journey. All programs are personalized to your unique goals and challenges.
        </p>
      </section>

      {/* Programs Comparison */}
      <section className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {/* 6-Month Program */}
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2
                className="uppercase text-[#0D1A12]"
                style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
              >
                6-Month Program
              </h2>
              <p className="text-sm font-semibold text-[#8a9b7a] uppercase tracking-wide">Foundation Building</p>
              <p className="text-sm text-slate-600">
                Perfect for new managers or those looking to strengthen their leadership foundations.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-[#0D1A12]">What You&apos;ll Learn</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Core Leadership Fundamentals:</strong> Essential skills every leader needs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Self-Awareness Development:</strong> Understanding your strengths and growth areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Communication Skills Mastery:</strong> Clear, effective communication techniques</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Work-Life Balance Strategies:</strong> Sustainable approaches to managing professional and personal life</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Time Management:</strong> Prioritization and productivity systems</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#0D1A12]/10">
              <h3 className="text-sm font-semibold text-[#0D1A12]">Program Structure</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Bi-weekly online 1-on-1 coaching sessions (30 min)</li>
                <li>• 25 total sessions</li>
                <li>• Email support between sessions</li>
                <li>• Personalized action plans</li>
                <li>• Progress assessments</li>
              </ul>
            </div>

            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
            >
              Book Free Consultation
            </Link>
          </div>

          {/* 9-Month Program */}
          <div className="rounded-[2rem] shadow-lg p-6 sm:p-8 space-y-6 relative" style={{ background: '#0D1A12' }}>
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1.5 rounded-full text-[#0D1A12]"
              style={{ background: '#F5E6A3' }}
            >
              MOST POPULAR
            </div>
            <div className="space-y-2">
              <h2
                className="uppercase text-[#F2EAD9]"
                style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
              >
                9-Month Program
              </h2>
              <p className="text-sm font-semibold text-[#F5E6A3] uppercase tracking-wide">Advanced Development</p>
              <p className="text-sm text-[#F2EAD9]/70">
                Ideal for managers ready to take their leadership to the next level and build high-performing teams.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-[#F2EAD9]">What You&apos;ll Learn</h3>
              <ul className="space-y-2 text-sm text-[#F2EAD9]/90">
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>Everything in 6-month program</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>Advanced Team Dynamics:</strong> Building and leading high-performing teams</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>Conflict Resolution Mastery:</strong> Navigate difficult conversations with confidence</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>Strategic Decision-Making:</strong> Framework for making better, faster decisions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>Emotional Intelligence:</strong> Leading with empathy and awareness</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F5E6A3] mt-0.5">✓</span>
                  <span><strong>Delegation & Empowerment:</strong> Building capable, autonomous teams</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-4 border-t border-white/10">
              <h3 className="text-sm font-semibold text-[#F2EAD9]">Program Structure</h3>
              <ul className="text-sm text-[#F2EAD9]/80 space-y-1">
                <li>• Weekly online 1-on-1 coaching sessions (30 min)</li>
                <li>• 37 total sessions</li>
                <li>• Unlimited email & messaging support</li>
                <li>• Customized leadership assessments</li>
                <li>• Quarterly progress reviews</li>
              </ul>
            </div>

            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#F5E6A3' }}
            >
              Book Free Consultation
            </Link>
          </div>

          {/* 12-Month Program */}
          <div className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2
                className="uppercase text-[#0D1A12]"
                style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
              >
                12-Month Program
              </h2>
              <p className="text-sm font-semibold text-[#8a9b7a] uppercase tracking-wide">Complete Transformation</p>
              <p className="text-sm text-slate-600">
                For leaders committed to comprehensive transformation and building a lasting leadership legacy.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-[#0D1A12]">What You&apos;ll Learn</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Everything in 9-month program</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Strategic Leadership Mastery:</strong> Long-term vision and planning</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Organizational Change Management:</strong> Leading transformation initiatives</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Executive Presence Development:</strong> Command respect and inspire confidence</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Culture Building:</strong> Create thriving, values-driven organizations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a9b7a] mt-0.5">✓</span>
                  <span><strong>Legacy Leadership:</strong> Build sustainable impact beyond your tenure</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#0D1A12]/10">
              <h3 className="text-sm font-semibold text-[#0D1A12]">Program Structure</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Weekly online 1-on-1 coaching sessions (30 min)</li>
                <li>• 50 total sessions</li>
                <li>• Priority 24/7 support</li>
                <li>• 360-degree feedback assessments</li>
                <li>• Quarterly strategic planning sessions</li>
                <li>• Guest expert sessions on specific topics</li>
              </ul>
            </div>

            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-full px-4 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all"
              style={{ background: '#B9C9A8' }}
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 overflow-x-auto">
        <h2
          className="uppercase text-[#0D1A12] mb-6"
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
        >
          Program Comparison
        </h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-[#0D1A12]/10">
              <th className="text-left py-3 px-2 font-semibold text-[#0D1A12]">Feature</th>
              <th className="text-center py-3 px-2 font-semibold text-[#0D1A12]">6 Months</th>
              <th className="text-center py-3 px-2 font-semibold text-[#0D1A12] rounded-t-xl" style={{ background: '#F5E6A3' }}>9 Months</th>
              <th className="text-center py-3 px-2 font-semibold text-[#0D1A12]">12 Months</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">1-on-1 Coaching Sessions</td>
              <td className="text-center py-3 px-2">25 online sessions (30 min)</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>37 online sessions (30 min)</td>
              <td className="text-center py-3 px-2">50 online sessions (30 min)</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">Session Frequency</td>
              <td className="text-center py-3 px-2">Bi-weekly</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>Weekly</td>
              <td className="text-center py-3 px-2">Weekly</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">Email Support</td>
              <td className="text-center py-3 px-2">✓</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>✓</td>
              <td className="text-center py-3 px-2">✓</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">Unlimited Messaging Support</td>
              <td className="text-center py-3 px-2">—</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>✓</td>
              <td className="text-center py-3 px-2">✓</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">Leadership Assessments</td>
              <td className="text-center py-3 px-2">Basic</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>Advanced</td>
              <td className="text-center py-3 px-2">360-degree</td>
            </tr>
            <tr className="border-b border-[#0D1A12]/10">
              <td className="py-3 px-2">Priority Support</td>
              <td className="text-center py-3 px-2">—</td>
              <td className="text-center py-3 px-2" style={{ background: '#F5E6A3' }}>—</td>
              <td className="text-center py-3 px-2">✓</td>
            </tr>
            <tr>
              <td className="py-3 px-2">Guest Expert Sessions</td>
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
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B9C9A8]">
            The Foundation
          </span>
          <h2
            className="uppercase text-[#F2EAD9] leading-[0.95]"
            style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Core Leadership Fundamentals
          </h2>
          <p className="text-base text-[#F2EAD9]/70 max-w-3xl mx-auto">
            Our coaching approach is built on fundamental principles that help coaches develop into effective, balanced leaders. These core fundamentals are integrated throughout all our programs.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Enhanced Self-Awareness',
              bg: '#F5E6A3',
              body: 'Help coaches develop deeper self-awareness by understanding their strengths, weaknesses, leadership style, and impact on others. Through assessments, reflection exercises, and feedback, coaches learn to recognize their patterns, triggers, and blind spots.',
              points: [
                'Identify personal leadership strengths and growth areas',
                'Understand emotional triggers and responses',
                'Recognize impact on team dynamics and performance',
              ],
            },
            {
              title: 'Work-Life Balance',
              bg: '#B9C9A8',
              body: 'Help coaches achieve sustainable work-life balance by establishing boundaries, prioritizing effectively, and creating systems that support both professional excellence and personal well-being. Learn to lead without sacrificing your health, relationships, or happiness.',
              points: [
                'Set healthy boundaries and maintain them',
                'Develop sustainable work habits and routines',
                'Integrate personal priorities with professional goals',
              ],
            },
            {
              title: 'Goal Identification',
              bg: '#A9C2D1',
              body: 'Help coaches identify and clarify their goals through structured exercises and deep reflection. Distinguish between what you think you should want and what truly matters to you, creating clear, meaningful objectives that align with your values and vision.',
              points: [
                'Clarify personal and professional aspirations',
                'Align goals with core values and purpose',
                'Set SMART goals that inspire action',
              ],
            },
            {
              title: 'Overcoming Leadership Dilemmas',
              bg: '#F0C9B8',
              body: 'Help coaches navigate complex leadership dilemmas and challenging situations with confidence. Develop frameworks for decision-making, conflict resolution, and managing competing priorities. Learn to make tough calls while maintaining relationships and integrity.',
              points: [
                'Navigate difficult decisions and trade-offs',
                'Resolve conflicts and manage team tensions',
                'Handle competing stakeholder expectations',
              ],
            },
            {
              title: 'Actionable Planning',
              bg: '#F5E6A3',
              body: 'Help coaches put together actionable plans to achieve their goals. Transform aspirations into concrete steps with timelines, milestones, and accountability measures. Learn to break down big goals into manageable actions and track progress effectively.',
              points: [
                'Create step-by-step action plans with clear milestones',
                'Establish accountability systems and check-ins',
                'Adapt plans based on progress and changing circumstances',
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
            <strong className="text-[#F2EAD9]">How It Works:</strong> These core fundamentals are woven throughout all coaching sessions. Your coach will work with you to assess where you are in each area, identify specific challenges, and develop personalized strategies to strengthen your leadership foundation. Each session builds on the previous one, creating a comprehensive development journey.
          </p>
        </div>
      </section>

      {/* Investment Section */}
      <section className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-10 text-center space-y-5">
        <h2
          className="uppercase text-[#0D1A12]"
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
        >
          Ready to Invest in Your Leadership?
        </h2>
        <p className="text-base text-slate-600 max-w-2xl mx-auto">
          Every program includes personalized coaching, actionable strategies, and ongoing support. Book a free consultation to discuss which program is right for you.
        </p>
        <Link
          href="https://calendly.com/coach_moteib"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-[#0D1A12] hover:brightness-105 transition-all shadow-lg"
          style={{ background: '#F5E6A3' }}
        >
          Schedule Free Consultation
        </Link>
      </section>
    </main>
  )
}
