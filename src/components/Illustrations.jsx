// Garment & map line-art illustrations, ported from the original injected SVGs.
// Gold stroke tones used throughout.
const G = '#e0c894'
const GL = '#cbae76'

export function Vest() {
  return (
    <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" fill="none" stroke={G} strokeWidth="2.4">
      <path d="M70 36c0 14 60 14 60 0" />
      <path d="M70 36 36 70l22 22 12-14v150h60V100l12 14 22-22-34-34" />
      <rect x="86" y="58" width="28" height="170" stroke={GL} strokeWidth="1.6" />
      <g stroke={GL} strokeWidth="1.4">
        <path d="M100 70v150" />
        <path d="M92 96h16M92 124h16M92 152h16M92 180h16" />
        <path d="M96 82l4 6 4-6M96 110l4 6 4-6" />
      </g>
      <circle cx="100" cy="30" r="9" strokeWidth="2" />
    </svg>
  )
}

export function Dance() {
  return (
    <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" fill="none" stroke={G} strokeWidth="2.4">
      <circle cx="100" cy="40" r="14" />
      <path d="M86 70c0 10 28 10 28 0" />
      <path d="M86 70 64 86l8 26 14-10v18h28v-18l14 10 8-26-22-16" />
      <path d="M84 124 50 220c34 16 66 16 100 0L116 124" />
      <g stroke={GL} strokeWidth="1.3">
        <path d="M66 168c22 10 46 10 68 0M60 192c26 12 54 12 80 0" />
        <path d="M100 124v96" />
      </g>
      <path d="M88 32c8 6 16 6 24 0" stroke={GL} strokeWidth="1.4" />
    </svg>
  )
}

export function Bride() {
  return (
    <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" fill="none" stroke={G} strokeWidth="2.4">
      <circle cx="100" cy="36" r="13" />
      <path d="M84 70 70 60 84 50M116 70l14-10-14-10" />
      <path d="M84 70c0 10 32 10 32 0" />
      <path d="M84 70c-6 18-6 36 0 50h32c6-14 6-32 0-50" />
      <path d="M84 120 56 240c30 12 58 12 88 0L116 120" />
      <g stroke={GL} strokeWidth="1.3">
        <path d="M100 120v118" />
        <path d="M70 180q30 14 60 0M64 210q36 16 72 0" />
      </g>
      <path d="M92 52c5 4 11 4 16 0" stroke={GL} strokeWidth="1.3" />
    </svg>
  )
}

export function Suit() {
  return (
    <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" fill="none" stroke={G} strokeWidth="2.4">
      <circle cx="100" cy="36" r="13" />
      <path d="M82 66c0 10 36 10 36 0" />
      <path d="M82 66 54 84v140h92V84l-28-18" />
      <path d="M82 66 100 130 118 66M100 86l-10 12 10 14 10-14-10-12" />
      <path d="M100 130v94" stroke={GL} strokeWidth="1.6" />
      <g stroke={GL} strokeWidth="1.4">
        <path d="M64 100v110M136 100v110" />
        <circle cx="100" cy="150" r="2.4" fill={GL} />
        <circle cx="100" cy="172" r="2.4" fill={GL} />
        <circle cx="100" cy="194" r="2.4" fill={GL} />
      </g>
    </svg>
  )
}

export function WorldMap() {
  return (
    <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg">
      <g fill="#e7d6bb">
        <path d="M40 70c30-14 80-18 110-6 14 6 6 30-10 36-22 8-50 22-60 44-10-20-46-28-50-50-3-16 4-18 10-24z" />
        <path d="M120 150c14-6 30-2 30 14-2 30-14 60-30 70-10-30-12-60-8-74 2-6 4-8 8-10z" />
        <path d="M210 60c30-10 70-8 96 4 16 8 4 28-12 30-30 4-40 26-60 24-16-2-18-22-30-34-8-10-2-20 6-24z" />
        <path d="M250 110c30-4 56 6 60 30 4 30-16 60-40 70-14-26-30-56-30-80 0-10 4-18 10-20z" />
        <path d="M340 70c30-6 60 4 70 24 6 16-10 24-26 22-24-4-40 6-52-10-8-12-2-30 8-36z" />
        <path d="M400 200c20-6 40 2 44 18 4 18-12 30-30 28-18-2-26-18-22-34 2-6 4-10 8-12z" />
      </g>
      <g stroke={GL} strokeWidth="1.4" fill="none" strokeDasharray="3 5" opacity=".8">
        <path d="M110 110 Q220 40 300 120" />
        <path d="M300 120 Q360 90 420 130" />
        <path d="M300 120 Q330 200 420 215" />
        <path d="M110 110 Q120 200 150 210" />
      </g>
      <g fill="#7a2c3a">
        <circle cx="110" cy="110" r="5" />
        <circle cx="300" cy="120" r="5" />
        <circle cx="360" cy="100" r="5" />
        <circle cx="420" cy="130" r="5" />
        <circle cx="150" cy="210" r="5" />
        <circle cx="420" cy="215" r="5" />
      </g>
    </svg>
  )
}

// Maps the original hero-pane gradient class to its garment art, for convenience.
export const ART = {
  hp1: Vest,
  hp2: Dance,
  hp3: Bride,
  hp4: Suit,
}
