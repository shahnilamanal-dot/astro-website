'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const ease = [0.25, 0.46, 0.45, 0.94] as const

const gradientText: React.CSSProperties = {
  background:           'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor:  'transparent',
  backgroundClip:       'text',
}

const BADGE_STYLES: Record<string, { border: string; color: string }> = {
  REGULAR:           { border: '#4ade80', color: '#4ade80' },
  'PRO PICK':        { border: '#60a5fa', color: '#60a5fa' },
  'BEST SELLER':     { border: '#fb923c', color: '#fb923c' },
  LIMITED:           { border: '#a78bfa', color: '#a78bfa' },
  'AVAILABLE SOON':  { border: '#555566', color: '#888899' },
}

const AVAILABLE_PRODUCTS = [
  {
    badge:    'REGULAR',
    category: 'Airflow Performance',
    categoryAccent: true,
    model:    'AGC-H19A',
    subtitle: 'Mid-Tower Powerhouse',
    coming:   false,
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
    badge:    'PRO PICK',
    category: 'Compact & Powerful',
    categoryAccent: false,
    model:    'AGC-H40M',
    subtitle: 'Full-Tower Titan',
    coming:   false,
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
    badge:    'BEST SELLER',
    category: 'Infinity Cooling',
    categoryAccent: false,
    model:    'AGC-L17M',
    subtitle: 'ATX Compact',
    coming:   false,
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
    badge:    'LIMITED',
    category: 'Performance Architecture',
    categoryAccent: true,
    model:    'AGC-L31A',
    subtitle: 'ATX Stealth Edition',
    coming:   false,
    specs: [
      { label: 'TYPE',          value: 'ATX Case' },
      { label: 'ARGB FANS',     value: '4× Infinity + 6-Port + Remote' },
      { label: 'PANEL',         value: 'Snap-On Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB + Type-C + HD Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 430mm' },
      { label: 'DIMENSIONS',    value: '440×238×455mm' },
    ],
  },
  {
    badge:    'AVAILABLE SOON',
    category: 'Panoramic Series',
    categoryAccent: false,
    model:    'AGC-P24X',
    subtitle: 'Full-View Showcase',
    coming:   true,
    specs: [
      { label: 'TYPE',          value: 'E-ATX Case' },
      { label: 'ARGB FANS',     value: '6× Infinity + Hub' },
      { label: 'PANEL',         value: '360° Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB-C + USB + Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 420mm' },
      { label: 'DIMENSIONS',    value: 'TBA' },
    ],
  },
  {
    badge:    'AVAILABLE SOON',
    category: 'Slim Line Series',
    categoryAccent: false,
    model:    'AGC-S12C',
    subtitle: 'Ultra-Slim Profile',
    coming:   true,
    specs: [
      { label: 'TYPE',          value: 'Mini-ITX Case' },
      { label: 'ARGB FANS',     value: '2×120mm Pre-Installed' },
      { label: 'PANEL',         value: 'Side Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB-C + USB + Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 280mm' },
      { label: 'DIMENSIONS',    value: 'TBA' },
    ],
  },
  {
    badge:    'AVAILABLE SOON',
    category: 'Titan Pro Series',
    categoryAccent: false,
    model:    'AGC-T33P',
    subtitle: 'Full-Tower Workstation',
    coming:   true,
    specs: [
      { label: 'TYPE',          value: 'Full-Tower E-ATX' },
      { label: 'ARGB FANS',     value: '8× ARGB + Controller' },
      { label: 'PANEL',         value: 'Dual Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB-C Gen2 + USB + Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 480mm' },
      { label: 'DIMENSIONS',    value: 'TBA' },
    ],
  },
  {
    badge:    'AVAILABLE SOON',
    category: 'Velocity Series',
    categoryAccent: false,
    model:    'AGC-V28R',
    subtitle: 'Airflow Optimized',
    coming:   true,
    specs: [
      { label: 'TYPE',          value: 'ATX Case' },
      { label: 'ARGB FANS',     value: '5×120mm Mesh Front' },
      { label: 'PANEL',         value: 'Hinged Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB-C + USB + Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 380mm' },
      { label: 'DIMENSIONS',    value: 'TBA' },
    ],
  },
  {
    badge:    'AVAILABLE SOON',
    category: 'Nova Series',
    categoryAccent: false,
    model:    'AGC-N19S',
    subtitle: 'Compact Performance',
    coming:   true,
    specs: [
      { label: 'TYPE',          value: 'Micro-ATX Case' },
      { label: 'ARGB FANS',     value: '4×120mm ARGB + Remote' },
      { label: 'PANEL',         value: 'Curved Tempered Glass' },
      { label: 'I/O INTERFACE', value: 'USB-C + USB + Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 320mm' },
      { label: 'DIMENSIONS',    value: 'TBA' },
    ],
  },
  {
    badge:    'AVAILABLE SOON',
    category: 'Extreme Edition',
    categoryAccent: false,
    model:    'AGC-X44E',
    subtitle: 'Flagship Powerhouse',
    coming:   true,
    specs: [
      { label: 'TYPE',          value: 'Super-Tower E-ATX' },
      { label: 'ARGB FANS',     value: '10× Infinity + Sync Hub' },
      { label: 'PANEL',         value: 'Full Panoramic Glass' },
      { label: 'I/O INTERFACE', value: 'Thunderbolt + USB-C + Audio' },
      { label: 'GPU CLEARANCE', value: 'Up to 520mm' },
      { label: 'DIMENSIONS',    value: 'TBA' },
    ],
  },
]

function ProductCard({ product, index }: { product: typeof AVAILABLE_PRODUCTS[0]; index: number }) {
  const badge = BADGE_STYLES[product.badge]
  const coming = product.coming

  return (
    <motion.div
      className="flex flex-col"
      style={{
        position:        'relative',
        borderRadius:    '16px',
        border:          `1px solid ${coming ? '#1e1e2a' : '#2a2a38'}`,
        padding:         '24px',
        overflow:        'hidden',
        backgroundColor: coming ? '#0d0d14' : '#111820',
        opacity:         coming ? 0.75 : 1,
        transition:      'border-color 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease',
        height:          '100%',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = coming ? '#3a3a50' : '#6cb8c4'
        el.style.boxShadow   = coming ? 'none' : '0 0 32px rgba(108,184,196,0.12)'
        el.style.opacity     = '1'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = coming ? '#1e1e2a' : '#2a2a38'
        el.style.boxShadow   = 'none'
        el.style.opacity     = coming ? '0.75' : '1'
      }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: coming ? 0.75 : 1, y: 0 }}
      transition={{ duration: 0.5, ease, delay: index * 0.06 }}
    >
      {/* Top glow */}
      <div
        style={{
          position:   'absolute',
          top: 0, left: 0, right: 0,
          height:     '160px',
          background: coming
            ? 'radial-gradient(ellipse at 50% -10%, rgba(80,80,120,0.1) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at 50% -10%, rgba(108,184,196,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Badge */}
      <span
        className="font-body uppercase self-start"
        style={{
          fontSize:      '9px',
          fontWeight:    600,
          letterSpacing: '0.12em',
          padding:       '3px 10px',
          borderRadius:  '999px',
          border:        `1px solid ${badge.border}`,
          color:         badge.color,
          marginBottom:  '14px',
          position:      'relative',
        }}
      >
        {product.badge}
      </span>

      {/* Category */}
      <span
        className="font-body"
        style={{
          fontSize:      '11px',
          letterSpacing: '0.05em',
          marginBottom:  '4px',
          color: coming ? 'var(--text-secondary)' : (product.categoryAccent ? 'var(--accent)' : 'var(--text-secondary)'),
        }}
      >
        {product.category}
      </span>

      {/* Model */}
      <div
        style={{
          filter:       coming ? 'none' : 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
          marginBottom: '4px',
        }}
      >
        <span
          className="font-heading uppercase"
          style={{
            display:              'block',
            fontSize:             '30px',
            fontWeight:           400,
            letterSpacing:        '0.03em',
            lineHeight:           1.1,
            ...(coming
              ? { color: 'rgba(255,255,255,0.3)' }
              : gradientText),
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
      <div style={{ height: '1px', backgroundColor: coming ? '#1e1e2a' : '#2a2a38', marginBottom: '14px' }} />

      {/* Specs */}
      <div className="flex flex-col" style={{ gap: '13px', flex: 1 }}>
        {product.specs.map(({ label, value }) => (
          <div key={label} className="flex justify-between items-baseline gap-2">
            <span
              className="font-body uppercase"
              style={{
                fontSize:      '13px',
                letterSpacing: '0.05em',
                color:         coming ? 'rgba(136,136,153,0.5)' : 'var(--text-secondary)',
                flexShrink:    0,
              }}
            >
              {label}
            </span>
            <span
              className="font-body text-right"
              style={{
                fontSize: '13px',
                color:    coming ? 'rgba(255,255,255,0.2)' : 'var(--text-primary)',
              }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: '1px', backgroundColor: coming ? '#1e1e2a' : '#2a2a38', margin: '14px 0' }} />

      {/* CTA */}
      {coming ? (
        <div
          className="font-body uppercase text-center"
          style={{
            display:       'block',
            padding:       '10px',
            fontSize:      '11px',
            letterSpacing: '0.15em',
            fontWeight:    500,
            border:        '1px solid #2a2a38',
            borderRadius:  '8px',
            color:         'rgba(136,136,153,0.5)',
            backgroundColor: 'transparent',
            cursor:        'default',
          }}
        >
          COMING SOON
        </div>
      ) : (
        <Link
          href={`/products/${product.model.toLowerCase()}`}
          className="font-body uppercase text-center transition-all duration-300"
          style={{
            display:         'block',
            padding:         '10px',
            fontSize:        '11px',
            letterSpacing:   '0.15em',
            fontWeight:      500,
            border:          '1px solid #ffffff',
            borderRadius:    '8px',
            color:           '#ffffff',
            backgroundColor: 'transparent',
            textDecoration:  'none',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(255,255,255,0.1)' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent' }}
        >
          VIEW CASE
        </Link>
      )}
    </motion.div>
  )
}

export default function ProductsPage() {
  return (
    <main style={{ backgroundColor: '#000000', minHeight: '100vh' }}>

      {/* Page header */}
      <div
        style={{
          paddingTop:    'clamp(100px, 11vw, 160px)',
          paddingBottom: 'clamp(48px, 5vw, 80px)',
          paddingLeft:   'clamp(40px, 10.77vw, 200px)',
          paddingRight:  'clamp(40px, 10.77vw, 200px)',
          borderBottom:  '1px solid #1a1a24',
        }}
      >
        <motion.div
          className="flex items-center gap-3"
          style={{ marginBottom: '20px' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <Link
            href="/"
            className="font-body uppercase"
            style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'var(--text-secondary)' }}
          >
            Home
          </Link>
          <span style={{ color: 'var(--text-secondary)', fontSize: '11px' }}>/</span>
          <span className="font-body uppercase" style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'var(--accent)' }}>
            Products
          </span>
        </motion.div>

        <motion.div
          style={{
            filter: 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
            marginBottom: '16px',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
        >
          <h1
            className="font-heading uppercase"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', fontWeight: 400, lineHeight: 1.1, ...gradientText }}
          >
            ALL PRODUCTS
          </h1>
        </motion.div>

        <motion.p
          className="font-body"
          style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, maxWidth: '560px' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.2 }}
        >
          The full Astro lineup — from current releases to upcoming models. 10 chassis engineered for every level of performance.
        </motion.p>
      </div>

      {/* Products grid */}
      <div
        style={{
          paddingTop:    'clamp(48px, 5vw, 80px)',
          paddingBottom: 'clamp(80px, 8vw, 140px)',
          paddingLeft:   'clamp(40px, 10.77vw, 200px)',
          paddingRight:  'clamp(40px, 10.77vw, 200px)',
        }}
      >
        {/* Count labels */}
        <motion.div
          className="flex items-center gap-6"
          style={{ marginBottom: '36px' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className="font-body" style={{ fontSize: '12px', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>
            10 PRODUCTS
          </span>
          <div style={{ width: '1px', height: '14px', backgroundColor: '#2a2a38' }} />
          <span className="font-body" style={{ fontSize: '12px', letterSpacing: '0.1em' }}>
            <span style={{ color: 'var(--accent)' }}>4</span>
            <span style={{ color: 'var(--text-secondary)' }}> AVAILABLE NOW</span>
          </span>
          <div style={{ width: '1px', height: '14px', backgroundColor: '#2a2a38' }} />
          <span className="font-body" style={{ fontSize: '12px', letterSpacing: '0.1em' }}>
            <span style={{ color: '#888899' }}>6</span>
            <span style={{ color: 'var(--text-secondary)' }}> COMING SOON</span>
          </span>
        </motion.div>

        {/* Grid */}
        <div
          className="grid gap-5"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          }}
        >
          {AVAILABLE_PRODUCTS.map((product, i) => (
            <ProductCard key={product.model} product={product} index={i} />
          ))}
        </div>
      </div>
    </main>
  )
}
