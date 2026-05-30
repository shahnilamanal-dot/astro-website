'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

const NAV_LINKS = [
  { label: 'ABOUT',    href: '/#about'    },
  { label: 'PRODUCTS', href: '/#products' },
  { label: 'GALLERY',  href: '/#gallery'  },
  { label: 'CONTACT',  href: '/#contact'  },
]

interface NavbarProps {
  logoUrl?: string
}

export default function Navbar({ logoUrl }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // On the homepage, use bare hash so Next.js doesn't re-navigate the page
  const resolveHref = (href: string) =>
    href.startsWith('/#') && pathname === '/' ? href.slice(1) : href

  return (
    <nav className="absolute top-0 left-0 right-0 z-50" style={{ backgroundColor: 'transparent' }}>
      <div
        className="w-full flex items-center justify-between py-4"
        style={{
          paddingLeft:  'clamp(20px, 10.77vw, 200px)',
          paddingRight: 'clamp(20px, 10.77vw, 200px)',
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt="Astro"
              width={120}
              height={40}
              className="h-8 md:h-10 w-auto object-contain"
              unoptimized
              priority
            />
          ) : (
            <span className="font-heading text-xl font-bold tracking-[0.3em]" style={{ color: 'var(--text-primary)' }}>
              ASTRO
            </span>
          )}
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={resolveHref(href)}
                className="font-body text-xs tracking-[0.2em] uppercase transition-colors duration-200"
                style={{ color: '#ffffff' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger — mobile only */}
        <button
          className="lg:hidden flex flex-col justify-center gap-[5px] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span style={{ display: 'block', width: '22px', height: '2px', backgroundColor: '#ffffff', transition: 'transform 0.3s', transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <span style={{ display: 'block', width: '22px', height: '2px', backgroundColor: '#ffffff', transition: 'opacity 0.3s', opacity: open ? 0 : 1 }} />
          <span style={{ display: 'block', width: '22px', height: '2px', backgroundColor: '#ffffff', transition: 'transform 0.3s', transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden flex flex-col"
          style={{ backgroundColor: 'rgba(10,10,15,0.97)', backdropFilter: 'blur(12px)', padding: '16px 24px 24px' }}
        >
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={resolveHref(href)}
              className="font-body text-sm tracking-[0.2em] uppercase py-3 border-b"
              style={{ color: '#ffffff', borderColor: 'var(--border)' }}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
