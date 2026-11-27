'use client'

import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  target: number
  suffix?: string
  announcement?: string
  duration?: number
}

export function CountUp({ target, suffix = '', announcement, duration = 1400 }: CountUpProps) {
  const valueRef = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const element = valueRef.current
    if (!element) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }

    let frame = 0
    let startedAt: number | null = null
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()

      const animate = (timestamp: number) => {
        if (startedAt === null) startedAt = timestamp
        const progress = Math.min((timestamp - startedAt) / duration, 1)
        const easedProgress = 1 - (1 - progress) ** 4
        setValue(Math.round(target * easedProgress))

        if (progress < 1) frame = requestAnimationFrame(animate)
      }

      frame = requestAnimationFrame(animate)
    }, { threshold: 0.35 })

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [duration, target])

  return (
    <>
      <span ref={valueRef} aria-hidden="true">{value.toLocaleString('pt-PT')}{suffix}</span>
      <span className="sr-only">{announcement ?? `${target}${suffix}`}</span>
    </>
  )
}
