/**
 * Generates an SVG Data URI representing an editorial artwork study.
 * Allows mock artworks to render seamlessly in <img> tags and the Lightbox modal.
 */
export function generateArtworkSvg({ title, medium, year, color1 = '#641D35', color2 = '#171518', accent = '#B68E9C', category = 'Study' }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1200" width="1000" height="1200">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${color1}" />
        <stop offset="60%" stop-color="${color2}" />
        <stop offset="100%" stop-color="#121013" />
      </linearGradient>
      <radialGradient id="halo" cx="65%" cy="35%" r="60%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.38" />
        <stop offset="100%" stop-color="${color1}" stop-opacity="0" />
      </radialGradient>
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.9  0 0 0 0 0.85  0 0 0 0 0.8  0 0 0 0.05 0" />
        <feBlend mode="overlay" />
      </filter>
    </defs>

    <!-- Canvas Base -->
    <rect width="1000" height="1200" fill="url(#bg)" />
    <rect width="1000" height="1200" fill="url(#halo)" />

    <!-- Abstract Editorial Compositions -->
    <g opacity="0.65">
      <circle cx="680" cy="420" r="280" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.4" />
      <circle cx="680" cy="420" r="180" fill="none" stroke="#F2EAE0" stroke-width="0.8" opacity="0.25" />
      <path d="M 120 700 C 350 400, 600 900, 880 500" fill="none" stroke="${accent}" stroke-width="2.5" opacity="0.6" />
      <path d="M 160 760 C 400 480, 650 940, 920 540" fill="none" stroke="#9D243B" stroke-width="1.5" opacity="0.4" />
      <rect x="220" y="260" width="360" height="480" fill="none" stroke="#F2EAE0" stroke-width="1" opacity="0.2" />
      <line x1="220" y1="500" x2="580" y2="500" stroke="#F2EAE0" stroke-width="0.75" opacity="0.2" />
    </g>

    <!-- Grain / Texture Overlay -->
    <rect width="1000" height="1200" fill="#F2EAE0" opacity="0.03" />

    <!-- Subtle Matting Border -->
    <rect x="50" y="50" width="900" height="1100" fill="none" stroke="rgba(242,234,224,0.12)" stroke-width="1" />

    <!-- Typography Plate in Artwork -->
    <text x="90" y="1030" font-family="'Cormorant Garamond', Georgia, serif" font-size="52" font-style="italic" fill="#F2EAE0" opacity="0.95">${title}</text>
    <text x="90" y="1075" font-family="'DM Sans', Helvetica, sans-serif" font-size="20" letter-spacing="4" text-transform="uppercase" fill="${accent}" opacity="0.85">${medium} · ${year}</text>
    <text x="90" y="1110" font-family="'DM Sans', Helvetica, sans-serif" font-size="14" letter-spacing="6" text-transform="uppercase" fill="#F2EAE0" opacity="0.4">RIVA BAIG STUDIO · ${category}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

