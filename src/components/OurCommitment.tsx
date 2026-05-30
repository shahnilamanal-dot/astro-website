'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ease = [0.25, 0.46, 0.45, 0.94] as const

export default function OurCommitment() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: '#1D2329',
        // Figma: H 252 ÷ 1680 = 15vw
        minHeight:    'clamp(160px, 15vw, 252px)',
        paddingLeft:  'clamp(40px, 10.77vw, 200px)',
        paddingRight: 'clamp(40px, 10.77vw, 200px)',
        display:      'flex',
        alignItems:   'center',
      }}
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-16 w-full">

        {/* Left — heading */}
        <motion.div
          style={{
            flex:    '0 0 auto',
            filter:  'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
          }}
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease }}
        >
          <span
            className="font-heading uppercase"
            style={{
              display:    'block',
              fontSize:   '34px',
              fontWeight: 400,
              lineHeight: 1.15,
              whiteSpace: 'nowrap',
              background:           'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor:  'transparent',
              backgroundClip:       'text',
            }}
          >
            OUR COMMITMENT
          </span>
        </motion.div>

        {/* Divider */}
        <div style={{ width: '1px', alignSelf: 'stretch', backgroundColor: 'var(--border)', flexShrink: 0 }} />

        {/* Right — body text */}
        <motion.p
          className="font-body"
          style={{
            flex:       1,
            fontSize:   'clamp(13px, 0.95vw, 16px)',
            lineHeight: 1.85,
            color:      'rgba(255,255,255,0.6)',
          }}
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
        >
          <em>
            We believe exceptional builds begin with exceptional tools. A chassis is not passive
            hardware — it&apos;s the foundation behind every frame, every render, every match.
          </em>{' '}
          ASTRO is engineered for the builders who refuse to compromise.
        </motion.p>

      </div>
    </section>
  )
}
