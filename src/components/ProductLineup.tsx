'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const ease = [0.25, 0.46, 0.45, 0.94] as const

const BADGE_STYLES: Record<string, { border: string; color: string }> = {
  REGULAR:      { border: '#4ade80', color: '#4ade80' },
  'PRO PICK':   { border: '#60a5fa', color: '#60a5fa' },
  'BEST SELLER':{ border: '#fb923c', color: '#fb923c' },
  LIMITED:      { border: '#a78bfa', color: '#a78bfa' },
}

const PRODUCTS = [
  {
    badge:         'REGULAR',
    category:      'Airflow Performance',
    categoryAccent: true,
    model:         'AGC-H19A',
    subtitle:      'Mid-Tower Powerhouse',
    specs: [
      { label: 'TYPE',          value: 'ATX Case' },
      { label: 'ARGB FANS',     value: '4×120mm Pre-Installed' },
      { label: 'PANEL',         value: 'Side Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB + HD Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 310mm' },
      { label: 'DIMENSIONS',    value: '338×190×428mm' },
    ],
  },
  {
    badge:         'PRO PICK',
    category:      'Compact & Powerful',
    categoryAccent: false,
    model:         'AGC-H40M',
    subtitle:      'Full-Tower Titan',
    specs: [
      { label: 'TYPE',          value: 'Micro-ATX Case' },
      { label: 'ARGB FANS',     value: '3×120mm Pre-Installed' },
      { label: 'PANEL',         value: 'Snap-On Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB + HD Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 295mm' },
      { label: 'DIMENSIONS',    value: '355×275×336mm' },
    ],
  },
  {
    badge:         'BEST SELLER',
    category:      'Infinity Cooling',
    categoryAccent: false,
    model:         'AGC-L17M',
    subtitle:      'ATX Compact',
    specs: [
      { label: 'TYPE',          value: 'Micro-ATX Case' },
      { label: 'ARGB FANS',     value: '3× Infinity + 6-Port + Remote' },
      { label: 'PANEL',         value: 'Snap-On Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB + Type-C + HD Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 345mm' },
      { label: 'DIMENSIONS',    value: '360×212×420mm' },
    ],
  },
  {
    badge:         'LIMITED',
    category:      'Performance Architecture',
    categoryAccent: true,
    model:         'AGC-L31A',
    subtitle:      'ATX Stealth Edition',
    specs: [
      { label: 'TYPE',          value: 'ATX Case' },
      { label: 'ARGB FANS',     value: '4× Infinity + 6-Port + Remote' },
      { label: 'PANEL',         value: 'Snap-On Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB + Type-C + HD Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 430mm' },
      { label: 'DIMENSIONS',    value: '440×238×455mm' },
    ],
  },
]

function ProductCard({ product, delay }: { product: typeof PRODUCTS[0]; delay: number }) {
  const badge = BADGE_STYLES[product.badge]

  return (
    <motion.div
      className="flex flex-col"
      style={{
        position:        'relative',
        width:           '280px',
        minWidth:        '280px',
        height:          '508px',
        scrollSnapAlign: 'start',
        borderRadius:    '16px',
        border:          '1px solid #2a2a38',
        padding:         '24px',
        overflow:        'hidden',
        transition:      'border-color 0.3s ease, box-shadow 0.3s ease',
        // dark card base
        backgroundColor: '#111820',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = '#6cb8c4'
        el.style.boxShadow   = '0 0 32px rgba(108,184,196,0.12)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = '#2a2a38'
        el.style.boxShadow   = 'none'
      }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {/* Top teal glow overlay */}
      <div
        style={{
          position:   'absolute',
          top:        0,
          left:       0,
          right:      0,
          height:     '160px',
          background: 'radial-gradient(ellipse at 50% -10%, rgba(108,184,196,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Badge — outline pill */}
      <span
        className="font-body uppercase self-start"
        style={{
          fontSize:     '9px',
          fontWeight:   600,
          letterSpacing:'0.12em',
          padding:      '3px 10px',
          borderRadius: '999px',
          border:       `1px solid ${badge.border}`,
          color:        badge.color,
          marginBottom: '14px',
          position:     'relative',
        }}
      >
        {product.badge}
      </span>

      {/* Category */}
      <span
        className="font-body"
        style={{
          fontSize:     '11px',
          letterSpacing:'0.05em',
          marginBottom: '4px',
          color: product.categoryAccent ? 'var(--accent)' : 'var(--text-secondary)',
        }}
      >
        {product.category}
      </span>

      {/* Model name — gradient */}
      <div style={{ filter: 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)', marginBottom: '4px' }}>
        <span
          className="font-heading uppercase"
          style={{
            display:    'block',
            fontSize:   '30px',
            fontWeight: 400,
            letterSpacing: '0.03em',
            lineHeight: 1.1,
            background:           'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor:  'transparent',
            backgroundClip:       'text',
          }}
        >
          {product.model}
        </span>
      </div>

      {/* Subtitle */}
      <span
        className="font-body"
        style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '16px' }}
      >
        {product.subtitle}
      </span>

      {/* Divider */}
      <div style={{ height: '1px', backgroundColor: '#2a2a38', marginBottom: '14px' }} />

      {/* Specs */}
      <div className="flex flex-col" style={{ gap: '13px', flex: 1 }}>
        {product.specs.map(({ label, value }) => (
          <div key={label} className="flex justify-between items-baseline gap-2">
            <span
              className="font-body uppercase"
              style={{ fontSize: '13px', letterSpacing: '0.05em', color: 'var(--text-secondary)', flexShrink: 0 }}
            >
              {label}
            </span>
            <span
              className="font-body text-right"
              style={{ fontSize: '13px', color: 'var(--text-primary)' }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: '1px', backgroundColor: '#2a2a38', margin: '14px 0' }} />

      {/* VIEW CASE — teal outline */}
      <Link
        href={`/products/${product.model.toLowerCase()}`}
        className="font-body uppercase text-center transition-all duration-300"
        style={{
          display:       'block',
          padding:       '10px',
          fontSize:      '11px',
          letterSpacing: '0.15em',
          fontWeight:    500,
          borderWidth:   '1px',
          borderStyle:   'solid',
          borderColor:   '#ffffff',
          borderRadius:  '8px',
          color:         '#ffffff',
          backgroundColor: 'transparent',
          textDecoration:  'none',
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement
          el.style.backgroundColor = 'rgba(255,255,255,0.1)'
          el.style.borderColor     = '#ffffff'
          el.style.color           = '#ffffff'
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement
          el.style.backgroundColor = 'transparent'
          el.style.borderColor     = '#ffffff'
          el.style.color           = '#ffffff'
        }}
      >
        VIEW CASE
      </Link>
    </motion.div>
  )
}

export default function ProductLineup() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="products"
      ref={ref}
      style={{
        backgroundColor: '#000000',
        paddingTop:    'clamp(60px, 7.14vw, 120px)',
        paddingBottom: 'clamp(60px, 7.14vw, 120px)',
      }}
    >
      {/* Header content — padded */}
      <div style={{ paddingLeft: 'clamp(40px, 10.77vw, 200px)', paddingRight: 'clamp(40px, 10.77vw, 200px)' }}>

      {/* Label */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-6"
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease }}
      >
        <div style={{ width: '80px', height: '1px', backgroundColor: 'var(--accent)' }} />
        <span className="font-body uppercase" style={{ fontSize: '11px', letterSpacing: '0.25em', color: 'var(--text-secondary)' }}>
          Astro Series Lineup
        </span>
        <div style={{ width: '80px', height: '1px', backgroundColor: 'var(--accent)' }} />
      </motion.div>

      {/* Heading */}
      <motion.div
        className="flex justify-center mb-5"
        style={{ filter: 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)' }}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease, delay: 0.1 }}
      >
        <span
          className="font-heading uppercase text-center"
          style={{
            display:    'block',
            fontSize:   '34px',
            fontWeight: 400,
            lineHeight: 1.2,
            background: 'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor:  'transparent',
            backgroundClip:       'text',
          }}
        >
          CHOOSE YOUR<br />BATTLESTATION
        </span>
      </motion.div>

      {/* Subtext */}
      <motion.p
        className="font-body text-center"
        style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, marginBottom: 'clamp(32px, 4vw, 64px)' }}
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease, delay: 0.2 }}
      >
        From compact showcase systems to flagship performance towers.<br />
        Find the gear that powers your next build.
      </motion.p>

      </div>{/* end header wrapper */}

      {/* Cards — full width, centered */}
      <div
        className="no-scrollbar flex gap-5"
        style={{
          overflowX:      'auto',
          scrollSnapType: 'x mandatory',
          justifyContent: 'center',
          paddingLeft:    '20px',
          paddingRight:   '20px',
        }}
      >
        {PRODUCTS.map((p, i) => (
          <ProductCard key={p.model} product={p} delay={0.25 + i * 0.08} />
        ))}
      </div>

      {/* SEE ALL */}
      <div style={{ paddingLeft: 'clamp(40px, 10.77vw, 200px)', paddingRight: 'clamp(40px, 10.77vw, 200px)' }}>
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease, delay: 0.55 }}
        >
          <Link
            href="/products"
            className="font-body uppercase transition-opacity duration-300 hover:opacity-85"
            style={{
              display:         'inline-flex',
              alignItems:      'center',
              justifyContent:  'center',
              width:           '202px',
              height:          '45px',
              fontSize:        '16px',
              lineHeight:      '120%',
              letterSpacing:   '0',
              fontWeight:      600,
              backgroundColor: '#6CB9C4',
              color:           '#000000',
              borderRadius:    '12px',
            }}
          >
            SEE ALL
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
