"use client"

import Link from 'next/link'
import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
import { usePathname } from 'next/navigation'

const HEADER_BG = '#0D1A12'
const HEADER_TEXT = '#F2EAD9'
const CTA_BG = '#F5E6A3'

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path: string) => {
    if (path === '/' || path === '/ar') {
      return pathname === path
    }
    return pathname?.startsWith(path)
  }

  return (
    <header className="w-full px-3 sm:px-4 md:px-6 pt-3 sm:pt-4">
      <div
        className="mx-auto w-full max-w-6xl rounded-full shadow-xl"
        style={{
          background: HEADER_BG,
          color: HEADER_TEXT,
        } as CSSProperties}
      >
        <div className="flex items-center gap-3 px-3 sm:px-4 py-2.5">
          {/* Hamburger Menu Button (Mobile Only) */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-full hover:bg-white/10 active:bg-white/20 transition-all"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={`w-5 h-0.5 bg-current rounded-full transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-current rounded-full transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-current rounded-full transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>

          {/* Left: Logo */}
          <Link
            href="/"
            className="shrink-0 flex items-center gap-2.5 text-base md:text-lg font-bold select-none text-[inherit] group"
            aria-label="MINDSHIFT ARABIA Home"
          >
            <span className="relative h-9 w-9 md:h-10 md:w-10 rounded-full bg-[#F2EAD9] p-1 group-hover:scale-105 transition-all overflow-hidden shadow-md">
              <Image
                src="/logo.png"
                alt="MINDSHIFT ARABIA logo"
                fill
                sizes="(max-width: 768px) 36px, 40px"
                className="object-cover rounded-full"
                priority
              />
            </span>
            <span
              className="hidden sm:inline text-lg md:text-xl tracking-wide"
              style={{ fontFamily: 'var(--font-anton)' }}
            >
              MINDSHIFT
            </span>
          </Link>

          {/* Center: Nav (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 ml-4" role="navigation">
            <Link
              href={pathname?.startsWith('/ar') ? '/ar' : '/'}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                isActive(pathname?.startsWith('/ar') ? '/ar' : '/')
                  ? 'bg-white/15 text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {pathname?.startsWith('/ar') ? 'الرئيسية' : 'Home'}
            </Link>
            <Link
              href={pathname?.startsWith('/ar') ? '/ar/coach' : '/coach'}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                isActive(pathname?.startsWith('/ar') ? '/ar/coach' : '/coach')
                  ? 'bg-white/15 text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {pathname?.startsWith('/ar') ? 'عن الكوتش' : 'About Coach'}
            </Link>
            <Link
              href={pathname?.startsWith('/ar') ? '/ar/programs' : '/programs'}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                isActive(pathname?.startsWith('/ar') ? '/ar/programs' : '/programs')
                  ? 'bg-white/15 text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {pathname?.startsWith('/ar') ? 'البرامج' : 'Programs'}
            </Link>
            <Link
              href={pathname?.startsWith('/ar') ? '/ar/blog' : '/blog'}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                isActive(pathname?.startsWith('/ar') ? '/ar/blog' : '/blog')
                  ? 'bg-white/15 text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {pathname?.startsWith('/ar') ? 'المدونة' : 'Blog'}
            </Link>
            <Link
              href={pathname?.startsWith('/ar') ? '/ar/contact' : '/contact'}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                isActive(pathname?.startsWith('/ar') ? '/ar/contact' : '/contact')
                  ? 'bg-white/15 text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {pathname?.startsWith('/ar') ? 'تواصل معنا' : 'Contact'}
            </Link>
          </nav>
          <div className="ml-auto flex-1 hidden md:flex"></div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <Link
              href={pathname?.startsWith('/ar') ? pathname.replace('/ar', '') || '/' : `/ar${pathname === '/' ? '' : pathname}`}
              className="inline-flex items-center gap-1.5 rounded-full px-3 md:px-4 py-2 text-xs md:text-sm font-medium border border-white/25 text-white/90 hover:bg-white/10 transition-all"
              aria-label="Switch language"
              title={pathname?.startsWith('/ar') ? 'Switch to English' : 'Switch to Arabic'}
            >
              <span className="font-semibold">{pathname?.startsWith('/ar') ? 'EN' : 'عربي'}</span>
            </Link>
            <Link
              href="https://calendly.com/coach_moteib"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs md:text-sm font-semibold text-[#0D1A12] hover:brightness-105 transition-all shadow"
              style={{ background: CTA_BG }}
            >
              {pathname?.startsWith('/ar') ? 'احجز مكالمتك' : "Let's Go"}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden mx-auto w-full max-w-6xl overflow-hidden transition-all duration-200 ease-out ${
          mobileMenuOpen ? 'max-h-[28rem] opacity-100 mt-2' : 'max-h-0 opacity-0 mt-0'
        }`}
      >
        <div
          className="rounded-[1.75rem] shadow-xl"
          style={{ background: HEADER_BG, color: HEADER_TEXT } as CSSProperties}
        >
          <nav className="flex flex-col px-4 py-3 space-y-1" role="navigation" aria-label="Mobile navigation">
              <Link
                href={pathname?.startsWith('/ar') ? '/ar' : '/'}
                className={`px-4 py-2.5 text-sm font-medium rounded-full transition-all ${
                  isActive(pathname?.startsWith('/ar') ? '/ar' : '/')
                    ? 'bg-white/15 text-white'
                    : 'text-white/80 hover:bg-white/10'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {pathname?.startsWith('/ar') ? 'الرئيسية' : 'Home'}
              </Link>
              <Link
                href={pathname?.startsWith('/ar') ? '/ar/coach' : '/coach'}
                className={`px-4 py-2.5 text-sm font-medium rounded-full transition-all ${
                  isActive(pathname?.startsWith('/ar') ? '/ar/coach' : '/coach')
                    ? 'bg-white/15 text-white'
                    : 'text-white/80 hover:bg-white/10'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {pathname?.startsWith('/ar') ? 'عن الكوتش' : 'About Coach'}
              </Link>
              <Link
                href={pathname?.startsWith('/ar') ? '/ar/programs' : '/programs'}
                className={`px-4 py-2.5 text-sm font-medium rounded-full transition-all ${
                  isActive(pathname?.startsWith('/ar') ? '/ar/programs' : '/programs')
                    ? 'bg-white/15 text-white'
                    : 'text-white/80 hover:bg-white/10'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {pathname?.startsWith('/ar') ? 'البرامج' : 'Programs'}
              </Link>
              <Link
                href={pathname?.startsWith('/ar') ? '/ar/blog' : '/blog'}
                className={`px-4 py-2.5 text-sm font-medium rounded-full transition-all ${
                  isActive(pathname?.startsWith('/ar') ? '/ar/blog' : '/blog')
                    ? 'bg-white/15 text-white'
                    : 'text-white/80 hover:bg-white/10'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {pathname?.startsWith('/ar') ? 'المدونة' : 'Blog'}
              </Link>
              <Link
                href={pathname?.startsWith('/ar') ? '/ar/contact' : '/contact'}
                className={`px-4 py-2.5 text-sm font-medium rounded-full transition-all ${
                  isActive(pathname?.startsWith('/ar') ? '/ar/contact' : '/contact')
                    ? 'bg-white/15 text-white'
                    : 'text-white/80 hover:bg-white/10'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {pathname?.startsWith('/ar') ? 'تواصل معنا' : 'Contact'}
              </Link>

              <div className="border-t border-white/15 pt-3 mt-2 flex flex-col gap-2">
                <Link
                  href="https://calendly.com/coach_moteib"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold rounded-full text-[#0D1A12]"
                  style={{ background: CTA_BG }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {pathname?.startsWith('/ar') ? 'احجز مكالمتك' : "Let's Go"}
                </Link>
                <Link
                  href={pathname?.startsWith('/ar') ? pathname.replace('/ar', '') || '/' : `/ar${pathname === '/' ? '' : pathname}`}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium rounded-full border border-white/25 text-white/90 hover:bg-white/10 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Switch language"
                >
                  <span className="font-semibold">{pathname?.startsWith('/ar') ? 'Switch to English' : 'التبديل إلى العربية'}</span>
                </Link>
              </div>
            </nav>
        </div>
      </div>
    </header>
  )
}
