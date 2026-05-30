export default function SmokeWave() {
  return (
    <svg
      viewBox="0 0 900 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="blur-heavy" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id="blur-mid" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id="blur-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="glow-teal" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Deep purple atmosphere blobs ── */}
      <ellipse cx="720" cy="200" rx="320" ry="260"
        fill="#4a1d7a" opacity="0.22" filter="url(#blur-heavy)" />
      <ellipse cx="600" cy="480" rx="240" ry="180"
        fill="#2d0e5c" opacity="0.18" filter="url(#blur-heavy)" />

      {/* ── Wide purple ribbon (background) ── */}
      <path
        d="M 900 -40 C 780 60 560 20 460 160 C 360 300 540 380 480 500 C 420 620 220 600 50 660"
        stroke="#7c3fa8" strokeWidth="90" strokeOpacity="0.12"
        strokeLinecap="round" filter="url(#blur-heavy)"
      />

      {/* ── Secondary teal ribbon (mid layer) ── */}
      <path
        d="M 900 80 C 760 110 600 60 500 190 C 400 320 580 400 510 530 C 440 640 260 610 80 680"
        stroke="#6cb8c4" strokeWidth="55" strokeOpacity="0.10"
        strokeLinecap="round" filter="url(#blur-heavy)"
      />

      {/* ── Purple mid strands ── */}
      <path
        d="M 900 10 C 800 90 640 55 540 175 C 440 295 600 370 545 490 C 490 600 310 580 140 640"
        stroke="#9b59d0" strokeWidth="12" strokeOpacity="0.35"
        strokeLinecap="round" filter="url(#blur-mid)"
      />
      <path
        d="M 900 -10 C 810 75 650 40 555 155 C 455 275 615 360 558 478 C 500 590 325 570 155 628"
        stroke="#7b3fa6" strokeWidth="6" strokeOpacity="0.3"
        strokeLinecap="round" filter="url(#blur-mid)"
      />

      {/* ── Main teal strands (brightest) ── */}
      <path
        d="M 900 120 C 770 140 610 95 510 205 C 410 315 590 395 525 515 C 460 630 275 605 95 670"
        stroke="#6cb8c4" strokeWidth="2.5" strokeOpacity="0.9"
        strokeLinecap="round" filter="url(#glow-teal)"
      />
      <path
        d="M 900 140 C 775 158 618 110 518 222 C 418 334 597 413 533 530 C 468 646 282 618 100 682"
        stroke="#8dd4de" strokeWidth="1.5" strokeOpacity="0.7"
        strokeLinecap="round" filter="url(#glow-teal)"
      />
      <path
        d="M 900 100 C 768 124 605 78 504 190 C 404 302 584 382 519 502 C 455 618 270 592 90 658"
        stroke="#6cb8c4" strokeWidth="1" strokeOpacity="0.5"
        strokeLinecap="round" filter="url(#blur-soft)"
      />

      {/* ── Fine hair strands for texture ── */}
      <path
        d="M 900 155 C 778 172 622 126 522 238 C 422 350 600 428 538 545 C 475 660 290 630 108 693"
        stroke="#a0e4ee" strokeWidth="0.8" strokeOpacity="0.4"
        strokeLinecap="round" filter="url(#blur-soft)"
      />
      <path
        d="M 900 170 C 782 185 628 140 528 252 C 428 364 605 440 545 558 C 482 670 296 640 115 702"
        stroke="#6cb8c4" strokeWidth="0.6" strokeOpacity="0.3"
        strokeLinecap="round"
      />

      {/* ── Upper curl ── */}
      <path
        d="M 900 -20 C 840 10 780 -10 730 30 C 680 70 700 130 660 150"
        stroke="#6cb8c4" strokeWidth="1.5" strokeOpacity="0.5"
        strokeLinecap="round" filter="url(#blur-soft)"
      />
      <path
        d="M 900 -30 C 845 5 790 -15 742 28 C 694 72 714 135 672 158"
        stroke="#9b59d0" strokeWidth="1" strokeOpacity="0.35"
        strokeLinecap="round" filter="url(#blur-soft)"
      />

      {/* ── Teal glow hotspot ── */}
      <ellipse cx="680" cy="160" rx="120" ry="80"
        fill="#6cb8c4" opacity="0.07" filter="url(#blur-heavy)" />
    </svg>
  )
}
