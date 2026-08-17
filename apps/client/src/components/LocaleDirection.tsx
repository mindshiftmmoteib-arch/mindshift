"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export default function LocaleDirection() {
  const pathname = usePathname()
  const isArabic = pathname?.startsWith('/ar')

  useEffect(() => {
    document.documentElement.lang = isArabic ? 'ar' : 'en'
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
  }, [isArabic])

  return null
}
