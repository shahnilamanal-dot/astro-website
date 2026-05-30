const SPECS = [
  { value: 'ARGB',     label: 'Addressable RGB'  },
  { value: 'TEMPERED', label: 'Glass Side Panel'  },
  { value: '340MM',    label: 'GPU Clearance'     },
  { value: '1 YEAR',   label: 'Warranty'          },
]

export default function SpecsBar() {
  return (
    // Figma: W 1680 × H 147, fill #111118
    <section
      className="w-full flex items-center"
      style={{
        backgroundColor: '#000000',
        borderTop:    '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        minHeight: 'clamp(100px, 8.75vw, 147px)',
      }}
    >
      <div
        className="w-full grid grid-cols-2 lg:flex"
        style={{ paddingInline: 'clamp(40px, 10.77vw, 200px)' }}
      >
        {SPECS.map(({ value, label }, i) => (
          <div key={value} className="flex-1 flex">
            {/* Vertical divider — skip on first item, hide on mobile */}
            {i > 0 && (
              <div
                className="hidden lg:block self-stretch"
                style={{ width: '1px', backgroundColor: 'var(--border)', marginRight: 'auto' }}
              />
            )}

            {/* Stat content */}
            <div className="flex-1 flex flex-col items-center justify-center gap-1">
              <span
                className="font-heading uppercase"
                style={{
                  fontSize:      'clamp(18px, 1.84vw, 30.84px)',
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
