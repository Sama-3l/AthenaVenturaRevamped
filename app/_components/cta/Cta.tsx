"use client"
import React, { useEffect, useRef } from 'react'
import styles from './cta.module.css'
import { useTheme } from '@/app/lib/ThemeContext'
import { usePathname, useRouter } from 'next/navigation'

const BOTTOM_GAP = 32

export default function Cta() {
  const buttonsRef = useRef<HTMLDivElement>(null)
  const theme = useTheme(0.9)
  const pathname = usePathname()
  const router = useRouter()

  const scrollToSection = (id: string) => {
    if (pathname !== '/') {
      router.push(`/#${id}`)
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    let frame = 0

    const place = () => {
      const buttons = buttonsRef.current
      if (!buttons) return

      const anchor = document.getElementById('cta-anchor')
      let offset = 0

      if (anchor) {
        const scroll = Math.max(window.scrollY, 0)
        // where the anchor sits when the page is not scrolled
        const start = anchor.getBoundingClientRect().top + window.scrollY
        const rest = window.innerHeight - BOTTOM_GAP - buttons.offsetHeight

        offset = start <= rest
          // title visible on load: buttons begin under it, then ease down to the resting spot
          ? Math.min(0, start + scroll - rest)
          // title below the fold: buttons travel with it, then stop at the resting spot
          : Math.max(0, start - scroll - rest)
      }

      buttons.style.transform = `translateY(${offset}px)`
      buttons.style.visibility = 'visible'
    }

    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(place)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // re-measure when fonts, images or a new page change the layout
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
    }
  }, [pathname])

  const formatter = new Intl.DateTimeFormat('en', { month: 'long' });
  const now = new Date();
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1);

  return (
    <div className={`${styles.cta_bar} ${theme === 'inverted' ? styles.cta_inverted : ''}`}>
      {/* <div className={styles.cta_note}>
        <div className={styles.dot}></div>
        <p>2 slots available for {formatter.format(nextMonth)}&apos;{String(nextMonth.getFullYear()).slice(-2)}</p>
      </div> */}
      <div ref={buttonsRef} className={styles.cta_buttons}>
        <button
          className={styles.btn_outline}
          data-text="Get a Free Brand/Idea Audit"
          onClick={() => window.open("https://tally.so/r/0QJd16", "_blank", "noopener,noreferrer")}
        >
          <span>Get a Free Brand/Idea Audit</span>
        </button>
        <button className={styles.btn_primary} data-text="Book a call" onClick={() => scrollToSection("reach-out")}>
          <span>Book a call</span>
        </button>
      </div>
    </div>
  )
}