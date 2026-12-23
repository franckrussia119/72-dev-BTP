'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import type { Img } from '@/cms/types'

export type Slide = { bg: Img; card: Img; eyebrow: string; title: string; titleStrong: string; lead: string }

export default function HeroSlider({ slides, button }: { slides: Slide[]; button: string }) {
  const [slide, setSlide] = useState(0)
  const total = slides.length

  const go = useCallback((i: number) => setSlide(((i % total) + total) % total), [total])

  useEffect(() => {
    if (total < 2) return
    const t = setInterval(() => setSlide((p) => (p + 1) % total), 5500)
    return () => clearInterval(t)
  }, [total])

  const s = slides[slide]
  if (!s) return null

  return (
    <section className="hero">
      {slides.map((sl, i) => (
        <div
          key={i}
          className={'hero-slide' + (i === slide ? ' active' : '')}
          style={{ backgroundImage: sl.bg.src ? `url(${sl.bg.src})` : undefined, backgroundPosition: sl.bg.pos || 'center' }}
        />
      ))}
      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-card" key={'card-' + slide}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {s.card.src && <img src={s.card.src} alt={s.card.alt || s.titleStrong} className="hero-card-img reveal" style={{ objectPosition: s.card.pos || 'center' }} />}
          {button && <Link href="/contact" className="hero-card-btn">{button}</Link>}
        </div>

        <div className="hero-text" key={'text-' + slide}>
          <div className="hero-eyebrow">
            <div className="eyebrow-line" />
            <span className="eyebrow-text">{s.eyebrow}</span>
          </div>
          <h1>
            {s.title}
            <strong>{s.titleStrong}</strong>
          </h1>
          <p className="hero-lead">{s.lead}</p>
          <div className="hero-actions">
            <Link href="/portfolio" className="btn-fill">View Our Projects</Link>
            <Link href="/contact" className="btn-ghost">
              Talk to an Expert <span className="arrow-line" />
            </Link>
          </div>
        </div>
      </div>

      {total > 1 && <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            className={'hdot' + (i === slide ? ' on' : '')}
            onClick={() => go(i)}
          />
        ))}
      </div>}

      {total > 1 && <div className="hero-num">
        <strong>{String(slide + 1).padStart(2, '0')}</strong>
        &nbsp;/&nbsp;{String(total).padStart(2, '0')}
      </div>}
    </section>
  )
}
