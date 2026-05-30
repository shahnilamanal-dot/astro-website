'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const ease = [0.25, 0.46, 0.45, 0.94] as const

export default function VideoSection() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    // Figma: W 1680 × H 509 → 509/1680 = 30.3vw
    <section
      ref={ref}
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{ height: 'clamp(340px, 30.3vw, 509px)' }}
    >
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center"
      >
        <source src="/images/video.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.65) 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center" style={{ paddingInline: 'clamp(40px, 10.77vw, 200px)' }}>

        {/* Label with accent lines */}
        <motion.div
          className="flex items-center gap-4 mb-5"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          <div style={{ width: '48px', height: '1px', backgroundColor: 'var(--accent)' }} />
          <span
            className="font-body uppercase"
            style={{ fontSize: '11px', letterSpacing: '0.25em', color: 'var(--text-secondary)' }}
          >
            Build Beyond Ordinary
          </span>
          <div style={{ width: '48px', height: '1px', backgroundColor: 'var(--accent)' }} />
        </motion.div>

        {/* Heading — Futury 34px, bottom-to-top gradient */}
        <motion.div
          style={{
            marginBottom: '20px',
            filter: 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease, delay: 0.12 }}
        >
          <span
            className="font-heading uppercase"
            style={{
              display:    'block',
              fontSize:   '34px',
              fontWeight: 400,
              lineHeight: 1.2,
              textAlign:  'center',
              background:           'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor:  'transparent',
              backgroundClip:       'text',
            }}
          >
            YOUR SETUP IS<br />YOUR IDENTITY
          </span>
        </motion.div>

        {/* Subtext */}
        <motion.p
          className="font-body"
          style={{
            fontSize:     'clamp(13px, 1vw, 16px)',
            color:        'rgba(255,255,255,0.7)',
            lineHeight:   1.7,
            marginBottom: '28px',
          }}
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease, delay: 0.22 }}
        >
          Build a station that speaks before you do.
        </motion.p>

        {/* CTA — same as banner EXPLORE CASES button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease, delay: 0.32 }}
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
            EXPLORE CASES
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
