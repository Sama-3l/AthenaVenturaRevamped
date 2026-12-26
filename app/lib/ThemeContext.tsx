'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

type Theme = 'default' | 'inverted'

/**
 * at:     where the line sits, from 0 (top of screen) to 1 (bottom)
 * offset: extra pixels, negative moves the line up
 */
export function useTheme(at = 0.5, offset = 0): Theme {
  const [theme, setTheme] = useState<Theme>('default')
  const pathname = usePathname()

  useEffect(() => {
    const getTheme = () => {
      const line = window.innerHeight * at + offset
      const sections = document.querySelectorAll<HTMLElement>('[data-theme]')
      let current: Theme = 'default'

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= line && rect.bottom >= line) {
          current = section.dataset.theme === 'inverted' ? 'inverted' : 'default'
        }
      })

      setTheme(current)
    }

    getTheme()
    window.addEventListener('scroll', getTheme, { passive: true })
    window.addEventListener('resize', getTheme)
    return () => {
      window.removeEventListener('scroll', getTheme)
      window.removeEventListener('resize', getTheme)
    }
  }, [at, offset, pathname])

  return theme
}