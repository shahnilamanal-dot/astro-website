'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const ease = [0.25, 0.46, 0.45, 0.94] as const

const FEATURES = [
  {
    num: '01',
    title: 'Engineered Airflow',
    desc: 'Every Astro chassis is designed with optimized thermal pathways, high-airflow intake architecture, and precision cooling performance.',
  },
  {
    num: '02',
    title: 'Premium Aesthetic',
    desc: 'Panoramic tempered glass, infinity mirror ARGB, clean detailing transform every build into a refined centerpiece to stand out.',
  },
  {
    num: '03',
    title: 'Gamer-First Innovation',
    desc: 'From spacious GPU clearance and advanced radiator support to Type-C connectivity and BTF motherboard compatibility.',
  },
  {
    num: '04',
    title: 'Crafted For Enthusiasts',
    desc: 'Every curve, panel, and internal layout is engineered for cleaner cable management, easier installation, and a seamless experience.',
  },
]

const gradientText: React.CSSProperties = {
  background:           'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor:  'transparent',
  backgroundClip:       'text',
}

export default function BrandPhilosophy() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="gallery"
      ref={ref}
      style={{
        backgroundColor: '#000000',
        paddingTop:    'clamp(60px, 7.14vw, 120px)',
        paddingBottom: 'clamp(60px, 7.14vw, 120px)',
        paddingLeft:   'clamp(40px, 10.77vw, 200px)',
        paddingRight:  'clamp(40px, 10.77vw, 200px)',
      }}
    >
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center w-full">

        {/* ── Left column ── */}
        <div className="flex-1 flex flex-col">

          {/* Label with accent line */}
          <motion.div
            className="flex items-center gap-3"
            style={{ marginBottom: '20px' }}
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease }}
          >
            <div style={{ width: '32px', height: '1px', backgroundColor: 'var(--accent)' }} />
            <span
              className="font-body uppercase"
              style={{ fontSize: '11px', letterSpacing: '0.25em', color: 'var(--text-secondary)' }}
            >
              Brand Philosophy
            </span>
          </motion.div>

          {/* Heading — 34px, 3 lines, bottom-to-top gradient */}
          <motion.div
            style={{
              marginBottom: 'clamp(32px, 3.57vw, 60px)',
              filter: 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
          >
            <span
              className="font-heading uppercase"
              style={{
                display:    'block',
                fontSize:   '34px',
                fontWeight: 400,
                lineHeight: 1.2,
                ...gradientText,
              }}
            >
              PERFORMANCE MEETS<br />PRECISION — BUILT<br />FOR DIFFERENT.
            </span>
          </motion.div>

          {/* Feature list */}
          <div className="flex flex-col" style={{ gap: '28px' }}>
            {FEATURES.map(({ num, title, desc }, i) => (
              <motion.div
                key={num}
                className="flex gap-4"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.1 }}
              >
                {/* Number + dash */}
                <span
                  className="font-body flex-shrink-0"
                  style={{ fontSize: '13px', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.05em', paddingTop: '2px' }}
                >
                  {num} —
                </span>

                {/* Title + description */}
                <div>
                  <p
                    className="font-heading uppercase"
                    style={{ fontSize: '15px', fontWeight: 400, color: 'var(--accent)', letterSpacing: '0.08em', marginBottom: '6px' }}
                  >
                    {title}
                  </p>
                  <p
                    className="font-body"
                    style={{ fontSize: '13px', lineHeight: 1.75, color: 'rgba(255,255,255,0.6)' }}
                  >
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Right column — two images stacked, Figma: 654×423.75px, r:23.24 ── */}
        <motion.div
          className="flex-shrink-0 flex flex-col"
          style={{ width: 'min(100%, clamp(260px, 38.93vw, 654px))', gap: '16px' }}
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
        >
          {['/images/brand-philosophy1.jpg', '/images/brand-philosophy2.jpg'].map((src, i) => (
            <div
              key={i}
              style={{
                borderRadius: '23.24px',
                overflow:     'hidden',
                aspectRatio:  '654 / 423.75',
                position:     'relative',
                width:        '100%',
              }}
            >
              <Image
                src={src}
                alt={`Brand philosophy ${i + 1}`}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
