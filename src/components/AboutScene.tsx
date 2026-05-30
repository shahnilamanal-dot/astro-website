'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const PARAGRAPHS = [
  'Experience a premium Gaming PC case brand focused on combining high-performance airflow engineering with modern minimalist aesthetics.',
  'Our cases are designed for gamers, creators and PC enthusiasts who demand visual experience and performance.',
  'Welcome to the next level of sustainable computing.',
]

const ease = [0.25, 0.46, 0.45, 0.94] as const

interface AboutSceneProps {
  imageUrl: string
}

export default function AboutScene({ imageUrl }: AboutSceneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="w-full"
      style={{
        backgroundColor: '#111118',
        paddingTop:    'clamp(60px, 7.14vw, 120px)',
        paddingBottom: 'clamp(60px, 7.14vw, 120px)',
        paddingLeft:   'clamp(40px, 10.77vw, 200px)',
        paddingRight:  'clamp(40px, 10.77vw, 200px)',
      }}
    >
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 w-full">

        {/* Left — PC internals image */}
        <motion.div
          className="flex-shrink-0"
          style={{ width: 'min(100%, clamp(260px, 30vw, 500px))' }}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease }}
        >
          <div
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              aspectRatio: '4 / 5',
              position: 'relative',
            }}
          >
            <Image
              src={imageUrl}
              alt="PC internals with ARGB lighting"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </motion.div>

        {/* Right — text content */}
        <div className="flex-1 flex flex-col items-end">

          {/* Label + accent line */}
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease, delay: 0.15 }}
          >
            <span
              className="font-body uppercase"
              style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'var(--text-secondary)' }}
            >
              About Astro
            </span>
            <div style={{ width: '32px', height: '1px', backgroundColor: 'var(--accent)' }} />
          </motion.div>

          {/* Heading */}
          <motion.h2
            style={{
              marginBottom: 'clamp(20px, 2.38vw, 40px)',
              filter: 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.25 }}
          >
            <span
              className="font-heading uppercase"
              style={{
                display:       'block',
                fontSize:      '33px',
                whiteSpace:    'nowrap',
                fontWeight:    400,
                lineHeight:    1.15,
                letterSpacing: '0.02em',
                textAlign:     'right',
                background:    'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
                backgroundClip: 'text',
              }}
            >
              ENGINEERED FOR<br />THE NEXT GENERATION<br />OF COMPUTING
            </span>
          </motion.h2>

          {/* Body paragraphs */}
          <div className="flex flex-col gap-4" style={{ maxWidth: '480px' }}>
            {PARAGRAPHS.map((text, i) => (
              <motion.p
                key={i}
                className="font-body text-right"
                style={{
                  fontSize:   'clamp(12px, 0.95vw, 16px)',
                  lineHeight: 1.8,
                  color:      'rgba(255,255,255,0.6)',
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease, delay: 0.35 + i * 0.1 }}
              >
                {text}
              </motion.p>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
