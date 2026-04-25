// SVG decorative elements — all hand-crafted, no external images required.
// Each export returns an SVG string that can be injected into the DOM.

export const ganesh = `
<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-ganesh" aria-hidden="true">
  <defs>
    <radialGradient id="ganeshHalo" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#f3d27a" stop-opacity="0.55"/>
      <stop offset="60%" stop-color="#c9a13b" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#7a1c2e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="100" cy="100" r="92" fill="url(#ganeshHalo)"/>
  <!-- halo rays -->
  <g stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.55">
    ${Array.from({ length: 36 }, (_, i) => {
      const a = (i * Math.PI * 2) / 36;
      const x1 = 100 + Math.cos(a) * 70;
      const y1 = 100 + Math.sin(a) * 70;
      const x2 = 100 + Math.cos(a) * (i % 2 ? 88 : 82);
      const y2 = 100 + Math.sin(a) * (i % 2 ? 88 : 82);
      return `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}"/>`;
    }).join('')}
  </g>
  <!-- inner ring -->
  <circle cx="100" cy="100" r="66" stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.6"/>
  <circle cx="100" cy="100" r="62" stroke="currentColor" stroke-width="0.4" fill="none" opacity="0.4" stroke-dasharray="2 3"/>

  <!-- Stylized Ganesh silhouette -->
  <g fill="currentColor">
    <!-- crown -->
    <path d="M100 48 L92 60 L86 56 L88 66 L80 64 L84 74 L74 74 L80 84 L100 80 L120 84 L126 74 L116 74 L120 64 L112 66 L114 56 L108 60 Z"/>
    <!-- head circle -->
    <ellipse cx="100" cy="98" rx="30" ry="26"/>
    <!-- ears -->
    <ellipse cx="68" cy="100" rx="10" ry="16" opacity="0.95"/>
    <ellipse cx="132" cy="100" rx="10" ry="16" opacity="0.95"/>
    <!-- trunk curving -->
    <path d="M100 110 Q98 130 110 138 Q124 144 122 156 Q120 164 110 162" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>
    <!-- tusks -->
    <path d="M90 116 Q86 124 92 130" stroke="currentColor" stroke-width="2" fill="none" opacity="0.85"/>
    <path d="M110 116 Q114 124 108 130" stroke="currentColor" stroke-width="2" fill="none" opacity="0.85"/>
    <!-- body -->
    <path d="M70 156 Q72 138 80 130 L120 130 Q128 138 130 156 Q132 178 120 188 Q100 196 80 188 Q68 178 70 156 Z"/>
    <!-- belt detail -->
    <path d="M74 168 Q100 174 126 168" stroke="#fbf6ec" stroke-width="1.4" fill="none" opacity="0.6"/>
    <!-- lotus base -->
    <path d="M60 196 Q70 192 80 196 Q90 192 100 196 Q110 192 120 196 Q130 192 140 196 L140 202 L60 202 Z" opacity="0.85"/>
  </g>

  <!-- tiny dot ornaments around halo -->
  <g fill="currentColor" opacity="0.7">
    ${Array.from({ length: 24 }, (_, i) => {
      const a = (i * Math.PI * 2) / 24;
      const x = 100 + Math.cos(a) * 76;
      const y = 100 + Math.sin(a) * 76;
      return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="0.9"/>`;
    }).join('')}
  </g>
</svg>
`;

export const mangoLeavesGarland = `
<svg viewBox="0 0 1200 80" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-toran" preserveAspectRatio="none" aria-hidden="true">
  <!-- string -->
  <path d="M0 8 Q600 24 1200 8" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/>
  <g fill="currentColor">
    ${Array.from({ length: 22 }, (_, i) => {
      const x = 30 + i * 54;
      const offset = Math.sin(i / 22 * Math.PI) * 14;
      const y = 12 + offset;
      const flip = i % 2 ? 1 : -1;
      return `
        <g transform="translate(${x} ${y})">
          <path d="M0 0 Q ${flip * 6} 18 0 36 Q ${flip * -6} 18 0 0 Z" opacity="0.92"/>
          <path d="M0 4 Q ${flip * 4} 18 0 32" stroke="#fbf6ec" stroke-width="0.5" fill="none" opacity="0.7"/>
        </g>`;
    }).join('')}
  </g>
</svg>
`;

export const kalasam = `
<svg viewBox="0 0 80 120" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-kalasam" aria-hidden="true">
  <g fill="currentColor">
    <!-- coconut -->
    <ellipse cx="40" cy="20" rx="10" ry="12" opacity="0.85"/>
    <!-- mango leaves around rim -->
    <path d="M22 28 Q14 34 16 44 Q24 38 30 36 Z" opacity="0.9"/>
    <path d="M58 28 Q66 34 64 44 Q56 38 50 36 Z" opacity="0.9"/>
    <path d="M40 30 Q34 40 30 36 Q40 32 50 36 Q46 40 40 30 Z" opacity="0.9"/>
    <!-- pot rim -->
    <path d="M16 42 L64 42 L60 50 L20 50 Z"/>
    <!-- pot body -->
    <path d="M20 50 Q14 62 18 78 Q22 92 40 96 Q58 92 62 78 Q66 62 60 50 Z"/>
    <!-- pot decorations -->
    <path d="M20 64 Q40 70 60 64" stroke="#fbf6ec" stroke-width="0.8" fill="none" opacity="0.6"/>
    <circle cx="40" cy="74" r="2" fill="#fbf6ec" opacity="0.6"/>
    <!-- base -->
    <rect x="26" y="96" width="28" height="6"/>
    <rect x="22" y="102" width="36" height="4"/>
  </g>
</svg>
`;

export const lotusDivider = `
<svg viewBox="0 0 400 40" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-divider" aria-hidden="true">
  <line x1="10" y1="20" x2="170" y2="20" stroke="currentColor" stroke-width="0.6"/>
  <line x1="230" y1="20" x2="390" y2="20" stroke="currentColor" stroke-width="0.6"/>
  <g transform="translate(200 20)" fill="currentColor">
    <path d="M0 -14 Q-4 -6 0 0 Q4 -6 0 -14 Z"/>
    <path d="M-12 -8 Q-12 0 0 0 Q-6 -4 -12 -8 Z" opacity="0.7"/>
    <path d="M12 -8 Q12 0 0 0 Q6 -4 12 -8 Z" opacity="0.7"/>
    <path d="M0 14 Q-4 6 0 0 Q4 6 0 14 Z" opacity="0.55"/>
    <circle cx="0" cy="0" r="1.6"/>
  </g>
  <circle cx="178" cy="20" r="1.4" fill="currentColor"/>
  <circle cx="222" cy="20" r="1.4" fill="currentColor"/>
</svg>
`;

export const rangoli = `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-rangoli" aria-hidden="true">
  <g transform="translate(100 100)" fill="none" stroke="currentColor" stroke-width="0.7">
    <circle r="92" opacity="0.25"/>
    <circle r="78" opacity="0.4" stroke-dasharray="1 3"/>
    <circle r="62" opacity="0.5"/>
    <circle r="40" opacity="0.6"/>
    <circle r="22" opacity="0.7"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      const x1 = Math.cos(a) * 22;
      const y1 = Math.sin(a) * 22;
      const x2 = Math.cos(a) * 62;
      const y2 = Math.sin(a) * 62;
      return `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" opacity="0.4"/>`;
    }).join('')}
    ${Array.from({ length: 8 }, (_, i) => {
      const a = (i * 45 * Math.PI) / 180;
      const cx = Math.cos(a) * 50;
      const cy = Math.sin(a) * 50;
      return `<g transform="translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${i * 45})">
        <path d="M0 -10 Q-4 -4 0 0 Q4 -4 0 -10 Z" fill="currentColor" stroke="none" opacity="0.55"/>
      </g>`;
    }).join('')}
    ${Array.from({ length: 16 }, (_, i) => {
      const a = (i * 22.5 * Math.PI) / 180;
      const cx = Math.cos(a) * 78;
      const cy = Math.sin(a) * 78;
      return `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="1.4" fill="currentColor" stroke="none" opacity="0.7"/>`;
    }).join('')}
  </g>
</svg>
`;

export const cornerFlourish = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-corner" aria-hidden="true">
  <g stroke="currentColor" stroke-width="0.8" fill="none">
    <path d="M10 10 Q10 60 60 60 Q90 60 90 90 Q90 110 110 110"/>
    <path d="M10 10 Q40 10 40 40 Q40 60 60 60" opacity="0.6"/>
    <circle cx="60" cy="60" r="3" fill="currentColor" stroke="none"/>
    <circle cx="40" cy="40" r="1.6" fill="currentColor" stroke="none"/>
    <circle cx="90" cy="90" r="1.6" fill="currentColor" stroke="none"/>
    <path d="M14 14 Q24 24 14 30 Q4 24 14 14 Z" fill="currentColor" stroke="none" opacity="0.5"/>
  </g>
</svg>
`;

export const templeArch = `
<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-arch" aria-hidden="true">
  <g fill="currentColor">
    <!-- gopuram tiers -->
    <rect x="20" y="92" width="160" height="6"/>
    <rect x="28" y="84" width="144" height="8"/>
    <path d="M40 84 Q40 60 60 56 L140 56 Q160 60 160 84 Z" opacity="0.92"/>
    <!-- arched opening -->
    <path d="M70 84 Q70 66 86 64 L114 64 Q130 66 130 84 Z" fill="#fbf6ec" opacity="0.95"/>
    <!-- top finial -->
    <path d="M100 56 L100 40 M94 44 L106 44 M96 36 L104 36" stroke="currentColor" stroke-width="1.6" fill="none"/>
    <circle cx="100" cy="32" r="3"/>
    <!-- side pillars -->
    <rect x="32" y="56" width="6" height="36"/>
    <rect x="162" y="56" width="6" height="36"/>
    <!-- side finials -->
    <path d="M28 56 L42 56 L38 50 L32 50 Z"/>
    <path d="M158 56 L172 56 L168 50 L162 50 Z"/>
  </g>
</svg>
`;

export const peacockFeather = `
<svg viewBox="0 0 60 200" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-peacock" aria-hidden="true">
  <g>
    <line x1="30" y1="180" x2="30" y2="60" stroke="currentColor" stroke-width="0.8"/>
    <ellipse cx="30" cy="40" rx="22" ry="32" fill="currentColor" opacity="0.18"/>
    <ellipse cx="30" cy="40" rx="14" ry="22" fill="currentColor" opacity="0.32"/>
    <ellipse cx="30" cy="40" rx="8" ry="14" fill="currentColor" opacity="0.6"/>
    <ellipse cx="30" cy="40" rx="3" ry="6" fill="currentColor"/>
    <!-- whispy strands -->
    <path d="M30 60 Q22 80 28 100 Q34 120 26 140" stroke="currentColor" stroke-width="0.4" fill="none" opacity="0.5"/>
    <path d="M30 60 Q38 80 32 100 Q26 120 34 140" stroke="currentColor" stroke-width="0.4" fill="none" opacity="0.5"/>
  </g>
</svg>
`;

// QR code – generated via numeric pattern that approximates a real-looking QR
// for the venue's Google Maps link. The QR is purely decorative; the actual
// "Open in Maps" button uses the real URL.
export const qrCode = (size = 240) => {
  const grid = 25;
  // deterministic pseudo-random pattern
  const seed = (i, j) => {
    const v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
    return (v - Math.floor(v)) > 0.52;
  };
  const cell = size / grid;
  let cells = '';
  for (let i = 0; i < grid; i++) {
    for (let j = 0; j < grid; j++) {
      // skip finder-pattern zones (top-left, top-right, bottom-left)
      const inFinder =
        (i < 7 && j < 7) ||
        (i < 7 && j >= grid - 7) ||
        (i >= grid - 7 && j < 7);
      if (inFinder) continue;
      if (seed(i, j)) {
        cells += `<rect x="${(j * cell).toFixed(2)}" y="${(i * cell).toFixed(2)}" width="${cell.toFixed(2)}" height="${cell.toFixed(2)}"/>`;
      }
    }
  }
  // finder patterns
  const finder = (x, y) => `
    <rect x="${x}" y="${y}" width="${cell * 7}" height="${cell * 7}" />
    <rect x="${x + cell}" y="${y + cell}" width="${cell * 5}" height="${cell * 5}" fill="#fbf6ec"/>
    <rect x="${x + cell * 2}" y="${y + cell * 2}" width="${cell * 3}" height="${cell * 3}" fill="currentColor"/>
  `;
  return `
    <svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" class="qr-code" aria-label="QR code for venue location">
      <rect width="${size}" height="${size}" fill="#fbf6ec"/>
      <g fill="currentColor">
        ${cells}
        ${finder(0, 0)}
        ${finder(size - cell * 7, 0)}
        ${finder(0, size - cell * 7)}
      </g>
    </svg>
  `;
};

export const monogram = `
<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" class="ornament ornament-monogram" aria-hidden="true">
  <defs>
    <linearGradient id="monoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#c9a13b"/>
      <stop offset="100%" stop-color="#7a1c2e"/>
    </linearGradient>
  </defs>
  <circle cx="90" cy="90" r="86" fill="none" stroke="url(#monoGrad)" stroke-width="1"/>
  <circle cx="90" cy="90" r="80" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.5" stroke-dasharray="2 4"/>
  <circle cx="90" cy="90" r="72" fill="none" stroke="currentColor" stroke-width="0.4" opacity="0.7"/>
  <text x="90" y="92" text-anchor="middle" dominant-baseline="middle"
        font-family="'Cinzel', serif" font-size="58" font-weight="600"
        fill="currentColor" letter-spacing="-2">N <tspan font-size="24" fill="#c9a13b">&amp;</tspan> H</text>
  <g transform="translate(90 90)" fill="currentColor">
    <path d="M0 -76 Q-2 -72 0 -68 Q2 -72 0 -76 Z"/>
    <path d="M0 76 Q-2 72 0 68 Q2 72 0 76 Z"/>
    <path d="M-76 0 Q-72 -2 -68 0 Q-72 2 -76 0 Z"/>
    <path d="M76 0 Q72 -2 68 0 Q72 2 76 0 Z"/>
  </g>
</svg>
`;
