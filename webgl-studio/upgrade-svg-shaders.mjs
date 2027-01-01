import fs from 'node:fs';
import path from 'node:path';

const ASSETS_DIR = path.resolve(import.meta.dirname, '..', 'assets');

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const SECTIONS = [
  {
    file: 'anim-about.svg',
    title: 'PRODUCT ENGINEERING · ARCHITECTURE · DESIGN SYSTEMS',
    sub: 'Full-Stack • React Native • AI Agents',
    c1: '#38BDF8',
    c2: '#34D399',
    dur: '3.8s',
  },
  {
    file: 'anim-arch.svg',
    title: 'SYSTEM BLUEPRINT · END-TO-END STACK',
    sub: 'Figma -> React / RN -> FastAPI / Node -> AWS / Firebase / Supabase',
    c1: '#34D399',
    c2: '#38BDF8',
    dur: '4.1s',
  },
  {
    file: 'anim-matrix.svg',
    title: 'PRODUCTION SHOWCASE · HIGHLIGHT MATRIX',
    sub: '17+ Shipped Web, Native Mobile & AI Platforms',
    c1: '#818CF8',
    c2: '#38BDF8',
    dur: '4.0s',
  },
  {
    file: 'anim-stack.svg',
    title: 'VERIFIED TECHNOLOGIES · CLOUD & EDGE',
    sub: '20+ Frameworks, BaaS & AI Engines',
    c1: '#10B981',
    c2: '#38BDF8',
    dur: '4.3s',
  },
  {
    file: 'anim-mobile.svg',
    title: 'NATIVE ANDROID & IOS · OFFLINE EDGE AI',
    sub: 'React Native 0.88 • Expo 58 • Capacitor • ML Kit OCR',
    c1: '#34D399',
    c2: '#2DD4BF',
    dur: '3.9s',
  },
  {
    file: 'anim-fullstack.svg',
    title: 'WEB PLATFORMS · ENTERPRISE ERP · ESCROW',
    sub: 'React 19 • Next.js • Express • PhonePe • Cloud',
    c1: '#38BDF8',
    c2: '#818CF8',
    dur: '4.2s',
  },
  {
    file: 'anim-ai.svg',
    title: 'AUTONOMOUS AGENTS · MULTIMODAL VISION AI',
    sub: 'Gemini 2.0 Flash • Groq SSE • Tool Calling',
    c1: '#A78BFA',
    c2: '#EC4899',
    dur: '3.7s',
  },
  {
    file: 'anim-uiux.svg',
    title: 'DESIGN SYSTEMS · CASE STUDIES · WCAG 2.1',
    sub: '380+ Figma Screens • User Research • CRO',
    c1: '#F43F5E',
    c2: '#FB923C',
    dur: '4.4s',
  },
  {
    file: 'anim-experience.svg',
    title: 'CAREER TIMELINE · PRODUCTION DELIVERY',
    sub: '2+ Years Hands-On Full-Stack & Mobile Engineering',
    c1: '#FBBF24',
    c2: '#34D399',
    dur: '4.5s',
  },
  {
    file: 'anim-connect.svg',
    title: 'CAREER SWITCH (IMMEDIATE) · CHENNAI · MADURAI · INDIA · SINGAPORE · DUBAI · SAUDI ARABIA',
    sub: 'Full-Time • Hybrid • On-Site • Remote',
    c1: '#38BDF8',
    c2: '#10B981',
    dur: '3.6s',
    fontSize: 12.8,
  },
];

for (const sec of SECTIONS) {
  const fSize = sec.fontSize ?? 13.8;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 56" width="100%" height="56" role="img" aria-label="${esc(sec.title)}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#060913"/>
      <stop offset="45%" stop-color="#0E172A"/>
      <stop offset="100%" stop-color="#060913"/>
    </linearGradient>
    <radialGradient id="shaderAura" cx="12%" cy="50%" r="48%">
      <stop offset="0%" stop-color="${sec.c1}" stop-opacity="0.26"/>
      <stop offset="55%" stop-color="${sec.c2}" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#060913" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="beamTop" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${sec.c1}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${sec.c2}" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="${sec.c1}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="beamBot" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${sec.c2}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${sec.c1}" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="${sec.c2}" stop-opacity="0"/>
    </linearGradient>
    <pattern id="microGrid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="${sec.c1}" stroke-opacity="0.06" stroke-width="0.9"/>
    </pattern>
    <clipPath id="cardClip"><rect x="1" y="1" width="1198" height="54" rx="11"/></clipPath>
  </defs>
  <g clip-path="url(#cardClip)">
    <rect width="1200" height="56" rx="11" fill="url(#bg)"/>
    <rect width="1200" height="56" rx="11" fill="url(#microGrid)"/>
    <rect width="1200" height="56" rx="11" fill="url(#shaderAura)">
      <animate attributeName="opacity" values="0.7;1;0.7" dur="3.4s" repeatCount="indefinite"/>
    </rect>
    <!-- Dual holographic horizon beams -->
    <rect x="-260" y="0" width="260" height="2.2" fill="url(#beamTop)">
      <animate attributeName="x" values="-260;1200" dur="${sec.dur}" repeatCount="indefinite"/>
    </rect>
    <rect x="1200" y="53.8" width="280" height="2.2" fill="url(#beamBot)">
      <animate attributeName="x" values="1200;-280" dur="${sec.dur}" repeatCount="indefinite"/>
    </rect>
  </g>
  <rect x="0.8" y="0.8" width="1198.4" height="54.4" rx="11" fill="none" stroke="#1E293B" stroke-width="1.3"/>
  <rect x="0" y="9" width="4" height="38" rx="2" fill="${sec.c1}"/>

  <!-- 3D Projected Wireframe Octahedron Node -->
  <g transform="translate(30,28)">
    <circle r="16" fill="${sec.c1}" fill-opacity="0.08" stroke="${sec.c1}" stroke-opacity="0.35" stroke-width="0.9"/>
    <ellipse rx="15" ry="5.5" fill="none" stroke="${sec.c2}" stroke-opacity="0.55" stroke-width="1">
      <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite"/>
    </ellipse>
    <polygon points="0,-10 9,0 0,10 -9,0" fill="none" stroke="#F8FAFC" stroke-opacity="0.85" stroke-width="1.2">
      <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="6s" repeatCount="indefinite"/>
    </polygon>
    <line x1="-9" y1="0" x2="9" y2="0" stroke="${sec.c1}" stroke-width="1">
      <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite"/>
    </line>
    <circle r="2.8" fill="${sec.c2}">
      <animate attributeName="r" values="2.2;3.6;2.2" dur="2s" repeatCount="indefinite"/>
    </circle>
  </g>

  <text x="58" y="33" fill="#F8FAFC" font-family="'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif" font-size="${fSize}" font-weight="700" letter-spacing="1.0">${esc(sec.title)}</text>
  <text x="1176" y="32" text-anchor="end" fill="#94A3B8" font-family="'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif" font-size="11.8" font-weight="600">${esc(sec.sub)}</text>
</svg>
`;
  fs.writeFileSync(path.join(ASSETS_DIR, sec.file), svg, 'utf8');
}

const impactSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 138" width="100%" height="138" role="img" aria-label="Verified Engineering Impact Highlights">
  <defs>
    <linearGradient id="cardBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#060B18"/>
      <stop offset="55%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#0A192F"/>
    </linearGradient>
    <pattern id="isoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38BDF8" stroke-opacity="0.055" stroke-width="0.9"/>
    </pattern>
    <linearGradient id="c1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#38BDF8" stop-opacity="0"/><stop offset="50%" stop-color="#60A5FA"/><stop offset="100%" stop-color="#818CF8" stop-opacity="0"/></linearGradient>
    <linearGradient id="c2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#34D399" stop-opacity="0"/><stop offset="50%" stop-color="#34D399"/><stop offset="100%" stop-color="#10B981" stop-opacity="0"/></linearGradient>
    <linearGradient id="c3" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#A78BFA" stop-opacity="0"/><stop offset="50%" stop-color="#C084FC"/><stop offset="100%" stop-color="#EC4899" stop-opacity="0"/></linearGradient>
    <linearGradient id="c4" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#FBBF24" stop-opacity="0"/><stop offset="50%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#F97316" stop-opacity="0"/></linearGradient>
  </defs>

  <g>
    <rect x="6" y="6" width="282" height="126" rx="15" fill="url(#cardBg)" stroke="#1E3A5F" stroke-width="1.3"/>
    <rect x="6" y="6" width="282" height="126" rx="15" fill="url(#isoGrid)"/>
    <rect x="24" y="6" width="110" height="3" rx="1.5" fill="url(#c1)">
      <animate attributeName="x" values="24;164;24" dur="3.6s" repeatCount="indefinite"/>
    </rect>
    <g transform="translate(262,28)">
      <circle r="9" fill="none" stroke="#38BDF8" stroke-opacity="0.4" stroke-width="1"/>
      <polygon points="0,-6 5,0 0,6 -5,0" fill="none" stroke="#7DD3FC" stroke-width="1">
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="7s" repeatCount="indefinite"/>
      </polygon>
      <circle r="2.2" fill="#38BDF8"/>
    </g>
    <text x="24" y="42" fill="#7DD3FC" font-family="'Segoe UI', -apple-system, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2">NATIVE &amp; HYBRID MOBILE</text>
    <text x="24" y="80" fill="#F8FAFC" font-family="'Segoe UI', -apple-system, sans-serif" font-size="27" font-weight="800">4+ Shipped</text>
    <text x="24" y="108" fill="#94A3B8" font-family="'Segoe UI', -apple-system, sans-serif" font-size="12">React Native 0.88 • Capacitor • ML Kit</text>
  </g>

  <g>
    <rect x="308" y="6" width="282" height="126" rx="15" fill="url(#cardBg)" stroke="#164E4A" stroke-width="1.3"/>
    <rect x="308" y="6" width="282" height="126" rx="15" fill="url(#isoGrid)"/>
    <rect x="326" y="6" width="110" height="3" rx="1.5" fill="url(#c2)">
      <animate attributeName="x" values="326;466;326" dur="4.0s" repeatCount="indefinite"/>
    </rect>
    <g transform="translate(564,28)">
      <circle r="9" fill="none" stroke="#34D399" stroke-opacity="0.4" stroke-width="1"/>
      <polygon points="0,-6 5,0 0,6 -5,0" fill="none" stroke="#6EE7B7" stroke-width="1">
        <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="7s" repeatCount="indefinite"/>
      </polygon>
      <circle r="2.2" fill="#34D399"/>
    </g>
    <text x="326" y="42" fill="#6EE7B7" font-family="'Segoe UI', -apple-system, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2">SAAS AUTOMATION</text>
    <text x="326" y="80" fill="#F8FAFC" font-family="'Segoe UI', -apple-system, sans-serif" font-size="27" font-weight="800">-50% Entry</text>
    <text x="326" y="108" fill="#94A3B8" font-family="'Segoe UI', -apple-system, sans-serif" font-size="12">Bajaj Billing &amp; Live Stock Sync</text>
  </g>

  <g>
    <rect x="610" y="6" width="282" height="126" rx="15" fill="url(#cardBg)" stroke="#3B2B63" stroke-width="1.3"/>
    <rect x="610" y="6" width="282" height="126" rx="15" fill="url(#isoGrid)"/>
    <rect x="628" y="6" width="110" height="3" rx="1.5" fill="url(#c3)">
      <animate attributeName="x" values="628;768;628" dur="4.2s" repeatCount="indefinite"/>
    </rect>
    <g transform="translate(866,28)">
      <circle r="9" fill="none" stroke="#C4B5FD" stroke-opacity="0.4" stroke-width="1"/>
      <polygon points="0,-6 5,0 0,6 -5,0" fill="none" stroke="#DDD6FE" stroke-width="1">
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="7s" repeatCount="indefinite"/>
      </polygon>
      <circle r="2.2" fill="#C4B5FD"/>
    </g>
    <text x="628" y="42" fill="#C4B5FD" font-family="'Segoe UI', -apple-system, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2">APPLIED VISION AI</text>
    <text x="628" y="80" fill="#F8FAFC" font-family="'Segoe UI', -apple-system, sans-serif" font-size="27" font-weight="800">15-Point Audit</text>
    <text x="628" y="108" fill="#94A3B8" font-family="'Segoe UI', -apple-system, sans-serif" font-size="12">Gemini 2.0 Vision + Real-Time SSE</text>
  </g>

  <g>
    <rect x="912" y="6" width="282" height="126" rx="15" fill="url(#cardBg)" stroke="#5B3B1E" stroke-width="1.3"/>
    <rect x="912" y="6" width="282" height="126" rx="15" fill="url(#isoGrid)"/>
    <rect x="930" y="6" width="110" height="3" rx="1.5" fill="url(#c4)">
      <animate attributeName="x" values="930;1070;930" dur="4.6s" repeatCount="indefinite"/>
    </rect>
    <g transform="translate(1168,28)">
      <circle r="9" fill="none" stroke="#FBBF24" stroke-opacity="0.4" stroke-width="1"/>
      <polygon points="0,-6 5,0 0,6 -5,0" fill="none" stroke="#FCD34D" stroke-width="1">
        <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="7s" repeatCount="indefinite"/>
      </polygon>
      <circle r="2.2" fill="#FBBF24"/>
    </g>
    <text x="930" y="42" fill="#FCD34D" font-family="'Segoe UI', -apple-system, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2">FULL-STACK AGRITECH</text>
    <text x="930" y="80" fill="#F8FAFC" font-family="'Segoe UI', -apple-system, sans-serif" font-size="27" font-weight="800">11-Screen Ops</text>
    <text x="930" y="108" fill="#94A3B8" font-family="'Segoe UI', -apple-system, sans-serif" font-size="12">PhonePe Escrow + AWS + OWASP</text>
  </g>
</svg>
`;
fs.writeFileSync(path.join(ASSETS_DIR, 'impact-strip.svg'), impactSvg, 'utf8');
console.log('Upgraded 10 section SVGs + impact-strip.svg');
