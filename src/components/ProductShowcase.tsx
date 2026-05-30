'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView, useScroll } from 'framer-motion'

const FRAME_COUNT = 151
const frameSrc = (i: number) =>
  `/explode-final/ezgif-frame-${String(i).padStart(3, '0')}.jpg`

const ease = [0.25, 0.46, 0.45, 0.94] as const

export default function ProductShowcase() {
  const headerRef  = useRef<HTMLDivElement>(null)
  const scrollRef  = useRef<HTMLDivElement>(null)
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const images     = useRef<HTMLImageElement[]>([])
  const frameIndex = useRef(0)
  const rafId      = useRef<number | null>(null)

  const inView = useInView(headerRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target:  scrollRef,
    offset:  ['start start', 'end end'],
  })

  // Draw a specific frame onto the canvas
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current
    const img    = images.current[index]
    if (!canvas || !img?.complete || img.naturalWidth === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  }

  // Preload all frames; draw frame 0 as soon as it loads
  useEffect(() => {
    const imgs: HTMLImageElement[] = []
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new window.Image()
      img.src = frameSrc(i + 1)
      if (i === 0) {
        img.onload = () => {
          const canvas = canvasRef.current
          if (canvas) {
            canvas.width  = img.naturalWidth
            canvas.height = img.naturalHeight
          }
          drawFrame(0)
        }
      }
      imgs.push(img)
    }
    images.current = imgs
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Sync scroll progress → frame via rAF
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const target = Math.min(
        Math.floor(v * (FRAME_COUNT - 1)),
        FRAME_COUNT - 1
      )
      if (target === frameIndex.current) return
      frameIndex.current = target

      if (rafId.current !== null) cancelAnimationFrame(rafId.current)
      rafId.current = requestAnimationFrame(() => drawFrame(target))
    })
    return () => {
      unsubscribe()
      if (rafId.current !== null) cancelAnimationFrame(rafId.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollYProgress])

  return (
    <section style={{ backgroundColor: '#1D2329' }}>

      {/* ── Header ── */}
      <div
        ref={headerRef}
        className="flex flex-col items-center"
        style={{
          paddingTop:    'clamp(60px, 7.14vw, 120px)',
          paddingLeft:   'clamp(40px, 10.77vw, 200px)',
          paddingRight:  'clamp(40px, 10.77vw, 200px)',
          paddingBottom: '48px',
        }}
      >
        {/* Label with accent lines */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          <div style={{ width: '80px', height: '1px', backgroundColor: 'var(--accent)' }} />
          <span
            className="font-body uppercase"
            style={{ fontSize: '11px', letterSpacing: '0.25em', color: 'var(--text-secondary)' }}
          >
            Precision In Layers
          </span>
          <div style={{ width: '80px', height: '1px', backgroundColor: 'var(--accent)' }} />
        </motion.div>

        {/* Heading — 34px, 2 lines, same gradient as hero */}
        <motion.div
          style={{
            filter: 'drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000) drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
        >
          <span
            className="font-heading uppercase"
            style={{
              display:    'block',
              fontSize:   '34px',
              fontWeight: 400,
              lineHeight: 1.2,
              textAlign:  'center',
              background: 'linear-gradient(to bottom, #ffffff 39%, rgba(163,163,163,0.4) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor:  'transparent',
              backgroundClip:       'text',
            }}
          >
            DESIGNED TO PERFORM<br />SCRAFTED FOR THE EXTRAORDINARY.
          </span>
        </motion.div>
      </div>

      {/* ── Scroll-linked image sequence ── */}
      {/* Tall container — scrolling through this drives the frames */}
      <div
        ref={scrollRef}
        style={{ height: `${FRAME_COUNT * 6}px`, position: 'relative' }}
      >
        {/* Sticky viewport — stays pinned while user scrolls the tall container */}
        <div
          style={{
            position:       'sticky',
            top:            0,
            height:         '100vh',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            paddingLeft:    'clamp(24px, 5vw, 80px)',
            paddingRight:   'clamp(24px, 5vw, 80px)',
          }}
        >
          <canvas
            ref={canvasRef}
            style={{
              width:        '100%',
              maxWidth:     '1100px',
              height:       'auto',
              display:      'block',
              borderRadius: '20px',
            }}
          />
        </div>
      </div>

    </section>
  )
}
