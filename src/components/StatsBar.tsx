const STATS = [
  { value: '270°',   label: 'Panoramic View'       },
  { value: '1 YEAR', label: 'Warranty Coverage'     },
  { value: '48HR',   label: 'Nationwide Delivery'   },
  { value: 'ARGB',   label: 'Addressable RGB Fans'  },
]

export default function StatsBar() {
  return (
    // Figma: W 1680 × H 167, fill #1D2329
    <section
      className="w-full flex items-center"
      style={{
        backgroundColor: '#1D2329',
        minHeight:       'clamp(140px, 9.94vw, 167px)',
        borderTop:       '1px solid var(--border)',
        borderBottom:    '1px solid var(--border)',
      }}
    >
      <div
        className="w-full grid grid-cols-2 lg:flex"
        style={{
          paddingInline: 'clamp(40px, 10.77vw, 200px)',
        }}
      >
        {STATS.map(({ value, label }, i) => (
          <div key={value} className="flex-1 flex">
            {/* Vertical divider */}
            {i > 0 && (
              <div
                className="hidden md:block self-stretch"
                style={{ width: '1px', backgroundColor: 'var(--border)', marginRight: 'auto' }}
              />
            )}

            {/* Stat content */}
            <div className="flex-1 flex flex-col items-center justify-center gap-2">
              <span
                className="font-heading uppercase"
                style={{
                  fontSize:      '30px',
                  fontWeight:    400,
                  letterSpacing: '0.05em',
                  color:         'var(--accent)',
                  lineHeight:    1,
                }}
              >
                {value}
              </span>
              <span
                className="font-body uppercase"
                style={{
                  fontSize:      '14px',
                  fontWeight:    400,
                  letterSpacing: '0.1em',
                  color:         '#ffffff',
                  lineHeight:    1,
                }}
              >
                {label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
