'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar({ logoMark, logoName, logoSub, cta }: { logoMark: string; logoName: string; logoSub: string; cta: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <nav className="nav" style={{ boxShadow: scrolled ? '0 6px 30px rgba(0,0,0,0.45)' : 'none' }}>
      <Link href="/" className="logo-wrap" aria-label={`${logoName} home`}>
        <div className="logo-mark"><span>{logoMark}</span></div>
        <div>
          <div className="logo-name">{logoName}</div>
          <div className="logo-sub">{logoSub}</div>
        </div>
      </Link>

      <div className="nav-links">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={'nav-link' + (pathname === l.href ? ' active' : '')}
          >
            {l.label}
          </Link>
        ))}
      </div>

      <Link href="/contact" className="nav-cta">{cta}</Link>

      <button
        className="mobile-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>

      {open && (
        <div className="mobile-menu">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={'nav-link' + (pathname === l.href ? ' active' : '')}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="nav-cta" style={{ textAlign: 'center' }}>{cta}</Link>
        </div>
      )}
    </nav>
  )
}
