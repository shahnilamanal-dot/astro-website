'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const gradientText: React.CSSProperties = {
  background:           'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor:  'transparent',
  backgroundClip:       'text',
  filter: 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
}

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer id="contact" style={{ backgroundColor: '#1D2329', position: 'relative', overflow: 'hidden' }}>

      {/* Watermark ASTRO text */}
      <div
        aria-hidden="true"
        className="font-heading uppercase absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{
          fontSize:   'clamp(120px, 22vw, 380px)',
          fontWeight: 700,
          color:      'rgba(255,255,255,0.03)',
          letterSpacing: '0.1em',
          userSelect: 'none',
        }}
      >
        ASTRO
      </div>

      {/* Top content — 3 columns */}
      <div
        style={{
          position:      'relative',
          zIndex:        1,
          paddingTop:    'clamp(50px, 5.95vw, 100px)',
          paddingBottom: 'clamp(40px, 4.76vw, 80px)',
          paddingLeft:   'clamp(40px, 10.77vw, 200px)',
          paddingRight:  'clamp(40px, 10.77vw, 200px)',
          display:       'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap:           '40px',
        }}
      >
        {/* Column 1 — Contact Us */}
        <div>
          <div style={{ marginBottom: '24px', display: 'inline-block', ...gradientText }}>
            <span className="font-heading uppercase" style={{ fontSize: '20px', fontWeight: 400, letterSpacing: '0.05em' }}>
              Contact Us
            </span>
          </div>
          <p className="font-body" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
            info@astro.com.pk
          </p>
        </div>

        {/* Column 2 — Social Info */}
        <div>
          <div style={{ marginBottom: '24px', display: 'inline-block', ...gradientText }}>
            <span className="font-heading uppercase" style={{ fontSize: '20px', fontWeight: 400, letterSpacing: '0.05em' }}>
              Social Info
            </span>
          </div>
          <div className="flex flex-col" style={{ gap: '10px' }}>
            {['Instagram', 'Facebook'].map((name) => (
              <Link
                key={name}
                href="#"
                className="font-body transition-colors duration-200"
                style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
              >
                {name}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3 — Get Updates */}
        <div>
          <div style={{ marginBottom: '24px', display: 'inline-block', ...gradientText }}>
            <span className="font-heading uppercase" style={{ fontSize: '20px', fontWeight: 400, letterSpacing: '0.05em' }}>
              Get Updates
            </span>
          </div>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="font-body flex-1"
              style={{
                backgroundColor: 'transparent',
                border:          'none',
                borderBottom:    '1px solid rgba(255,255,255,0.3)',
                color:           '#ffffff',
                fontSize:        '14px',
                padding:         '8px 0',
                outline:         'none',
              }}
            />
            <button
              type="button"
              className="font-body uppercase"
              style={{
                backgroundColor: '#6CB9C4',
                color:           '#000000',
                fontSize:        '14px',
                fontWeight:      600,
                letterSpacing:   '0.08em',
                padding:         '8px 20px',
                borderRadius:    '8px',
                border:          'none',
                cursor:          'pointer',
                flexShrink:      0,
              }}
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.15)', position: 'relative', zIndex: 1, marginInline: 'clamp(40px, 10.77vw, 200px)' }} />

      {/* Bottom — large logo + tagline */}
      <div
        style={{
          position:       'relative',
          zIndex:         1,
          paddingTop:     'clamp(40px, 5.95vw, 100px)',
          paddingBottom:  'clamp(5px, 5.95vw, 65px)',
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          gap:            '12px',
        }}
      >
        <Image
          src="/images/footer-logo.png"
          alt="Astro Gaming Case"
          width={463}
          height={196}
          style={{
            width:  'clamp(200px, 27.57vw, 463px)',
            height: 'auto',
            display: 'block',
          }}
          unoptimized
        />
      </div>

    </footer>
  )
}
