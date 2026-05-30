'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

interface HeroSceneProps {
  backgroundUrl: string
}

const gradientText: React.CSSProperties = {
  background: 'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
}

const textStroke: React.CSSProperties = {
  filter:
    'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
}

export default function HeroScene({ backgroundUrl }: HeroSceneProps) {
  return (
    // Frame: 1680 × 754px → height scales as 44.88vw
    <section
      className="relative w-full overflow-hidden"
      style={{ height: 'clamp(560px, 44.88vw, 900px)' }}
    >
      {/* Background image */}
      <Image
        src={backgroundUrl}
        alt=""
        aria-hidden="true"
        fill
        className="object-cover object-center"
        unoptimized
        priority
      />

      {/* Left gradient overlay — Figma: #000000 100% at 0% → #000000 0% at 100%, linear */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, #000000 0%, transparent 42%)',
        }}
      />


      {/* Content
          paddingLeft : 181px ÷ 1680px = 10.77vw
          paddingTop  : 198px ÷ 1680px = 11.79vw
          (143px below navbar which is ~55px tall = 198px from frame top)
      */}
      <div
        className="absolute inset-0"
        style={{
          paddingTop:  'clamp(100px, 11.79vw, 220px)',
          paddingLeft: 'clamp(40px,  10.77vw, 200px)',
        }}
      >
        {/* Heading block — Figma W:656 → 39.05vw */}
        <div style={{ maxWidth: 'clamp(300px, 39.05vw, 660px)' }}>

          {/* BUILT FOR / PERFORMANCE. — filter on outer, gradient-clip on inner span */}
          <motion.div
            style={textStroke}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span
              className="font-heading"
              style={{
                display:       'block',
                fontSize:      'clamp(28px, 3.98vw, 66.81px)',
                lineHeight:    'normal',
                letterSpacing: '0',
                fontWeight:    400,
                ...gradientText,
              }}
            >
              BUILT FOR<br />PERFORMANCE.
            </span>
          </motion.div>

          {/* Accent rule — awaiting Figma exact values */}
          <motion.div
            style={{
              height:          '2px',
              width:           '48px',
              backgroundColor: 'var(--accent)',
              transformOrigin: 'left center',
              marginTop:       '12px',
              marginBottom:    '16px',
            }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.38 }}
          />

          {/* Body text — Inter Regular 18px, lh 33px, #FFFFFF 60% (Figma W:686) */}
          <motion.p
            className="font-body"
            style={{
              fontSize:      'clamp(12px, 1.07vw, 18px)',
              lineHeight:    'clamp(22px, 1.96vw, 33px)',
              letterSpacing: '0',
              color:         'rgba(255,255,255,0.6)',
              maxWidth:      'clamp(280px, 40.83vw, 686px)',
            }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.5 }}
          >
            High performance gaming cases built for style, airflow and next-gen
            hardware. Delivering premium design, lasting durability, and
            dependable performance.
          </motion.p>

          {/* CTA — Figma: W:202 H:45, fill #6CB9C4, radius 12px, pad 8px/24px */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.62 }}
          >
            <Link
              href="/products"
              className="font-body uppercase transition-opacity duration-300 hover:opacity-85"
              style={{
                display:         'inline-flex',
                alignItems:      'center',
                justifyContent:  'center',
                marginTop:       '24px',
                width:           '202px',
                height:          '45px',
                fontSize:        '16px',
                lineHeight:      '120%',
                letterSpacing:   '0',
                backgroundColor: '#6CB9C4',
                color:           '#000000',
                borderRadius:    '12px',
                fontWeight:      600,
              }}
            >
              EXPLORE CASES
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
