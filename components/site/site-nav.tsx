'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { BrandMark } from './brand-mark'

const links = [
  { label: 'Quem somos', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'Parceiros', href: '#partners' },
  { label: 'Projectos', href: '#projects' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 32)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-shell">
        <a className="wordmark" href="#top" aria-label="Construtel — início" onClick={() => setMenuOpen(false)}>
          <BrandMark />
          <span className="wordmark-copy">
            <span className="wordmark-name">CONSTRUTEL</span>
            <span className="wordmark-caption">ENGENHARIA & TELECOMUNICAÇÕES</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="mobile-contact-link" href="#contact" onClick={() => setMenuOpen(false)}>
            Contactos <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>

        <div className="nav-actions">
          <a className="nav-phone" href="tel:+244923690124" aria-label="Ligar para mais 244 923 690 124">
            <Phone aria-hidden="true" />
            <span>+244 923 690 124</span>
          </a>
          <a className="button button-orange nav-cta" href="#contact">
            Fale connosco <ArrowUpRight aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`} id="mobile-menu" aria-hidden={!menuOpen}>
        <nav aria-label="Navegação móvel">
          {links.map((link, index) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              <span className="mobile-link-index">0{index + 1}</span>{link.label}<ArrowUpRight aria-hidden="true" />
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            <span className="mobile-link-index">05</span>Contactos<ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
        <a className="mobile-menu-phone" href="tel:+244923690124"><Phone aria-hidden="true" /> +244 923 690 124</a>
      </div>
    </header>
  )
}
