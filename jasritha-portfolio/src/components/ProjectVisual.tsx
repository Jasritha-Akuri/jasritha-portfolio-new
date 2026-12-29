import type { Project } from '../data/portfolio';

/**
 * Generative monochrome previews — one per project — drawn in SVG so they're crisp,
 * tiny, and follow the theme. They illustrate what each system does rather than
 * pretending to be screenshots.
 */
export default function ProjectVisual({ motif, cover = false }: { motif: Project['motif']; cover?: boolean }) {
  return (
    <svg viewBox="0 0 800 560" preserveAspectRatio={cover ? 'xMidYMid slice' : 'xMidYMid meet'} className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id={`grid-${motif}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="var(--line)" strokeWidth="1" />
        </pattern>
        <linearGradient id="beam" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--fg)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--fg)" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <rect width="800" height="560" fill="var(--surface)" />
      <rect width="800" height="560" fill={`url(#grid-${motif})`} opacity="0.6" />
      {motif === 'sahaj' && <Sahaj />}
      {motif === 'branch' && <Branch />}
      {motif === 'vision' && <Vision />}
      {motif === 'agent' && <Agent />}
      {motif === 'review' && <Review />}
      {motif === 'craft' && <Craft />}
      {motif === 'santa' && <Santa />}
      <style>{`
        @keyframes pv-scan { 0% { transform: translateY(0) } 100% { transform: translateY(300px) } }
        @keyframes pv-blink { 0%,100% { opacity: .15 } 50% { opacity: 1 } }
        @keyframes pv-dash { to { stroke-dashoffset: -40 } }
        @keyframes pv-spin { to { transform: rotate(360deg) } }
        @keyframes pv-pop { 0%, 20% { opacity: 0; transform: translateY(8px) } 30%, 85% { opacity: 1; transform: none } 100% { opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { svg * { animation: none !important } }
      `}</style>
    </svg>
  );
}

const MONO = 'var(--font-mono)';
const Label = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} fontFamily={MONO} fontSize="12" fill="var(--muted)" letterSpacing="2">
    {children}
  </text>
);

function Dashed({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke="var(--line)" strokeWidth="2" />
      <path d={d} fill="none" stroke="var(--fg)" strokeWidth="2" strokeDasharray="4 16" style={{ animation: `pv-dash 1.2s ${delay}s linear infinite` }} />
    </>
  );
}

function Pill({ x, y, label, solid = false, w = 164 }: { x: number; y: number; label: string; solid?: boolean; w?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 30} width={w} height="60" rx="30" fill={solid ? 'var(--fg)' : 'var(--bg)'} stroke="var(--fg)" strokeOpacity={solid ? 1 : 0.4} />
      <text x={x} y={y + 5} textAnchor="middle" fontFamily={MONO} fontSize="13" letterSpacing="2" fill={solid ? 'var(--bg)' : 'var(--fg)'}>
        {label}
      </text>
    </g>
  );
}

/** Hardware: petals in a vessel → pump → touchscreen with shade swatches. */
function Sahaj() {
  return (
    <g>
      <Dashed d="M 250 300 C 300 300, 300 300, 340 300" />
      <Dashed d="M 460 300 C 500 300, 500 300, 540 300" delay={0.4} />
      {/* extraction vessel */}
      <rect x="110" y="190" width="140" height="210" rx="18" fill="var(--bg)" stroke="var(--fg)" strokeOpacity=".5" />
      <rect x="110" y="300" width="140" height="100" rx="18" fill="var(--fg)" opacity=".16" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={140 + (i % 3) * 34} cy={330 + Math.floor(i / 3) * 36} rx="11" ry="6" fill="var(--fg)" transform={`rotate(${i * 38} ${140 + (i % 3) * 34} ${330 + Math.floor(i / 3) * 36})`} style={{ animation: `pv-blink 3.2s ${i * 0.3}s ease-in-out infinite` }} />
      ))}
      {/* pump */}
      <circle cx="400" cy="300" r="56" fill="var(--bg)" stroke="var(--fg)" strokeOpacity=".5" />
      <g style={{ transformOrigin: '400px 300px', animation: 'pv-spin 4s linear infinite' }}>
        {[0, 120, 240].map((a) => (
          <rect key={a} x="394" y="256" width="12" height="40" rx="6" fill="var(--fg)" transform={`rotate(${a} 400 300)`} />
        ))}
      </g>
      {/* touchscreen */}
      <rect x="540" y="200" width="170" height="200" rx="14" fill="var(--bg)" stroke="var(--fg)" />
      <rect x="556" y="218" width="138" height="12" rx="6" fill="var(--fg)" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={582 + i * 36} cy="270" r="13" fill="var(--fg)" opacity={0.2 + i * 0.22} />
      ))}
      <rect x="556" y="310" width="138" height="8" rx="4" fill="var(--line)" />
      <rect x="556" y="310" width="86" height="8" rx="4" fill="var(--fg)" style={{ animation: 'pv-blink 3s ease-in-out infinite' }} />
      <rect x="556" y="350" width="138" height="32" rx="16" fill="var(--fg)" />
      <Label x={56} y={80}>PETALS · LEAVES · ROOTS · BARK</Label>
      <Label x={56} y={508}>NATURAL DYE · PUMP · TOUCHSCREEN</Label>
    </g>
  );
}

/** Banking: a queue of customers answered by an assistant. */
function Branch() {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} style={{ animation: `pv-blink 3.4s ${i * 0.35}s ease-in-out infinite` }}>
          <circle cx={110 + i * 42} cy="300" r="12" fill="var(--fg)" />
          <path d={`M ${92 + i * 42} 346 a 18 22 0 0 1 36 0 v 10 h -36 z`} fill="var(--fg)" />
        </g>
      ))}
      <rect x="92" y="372" width="212" height="2" fill="var(--line)" />
      <g style={{ animation: 'pv-pop 6s ease-in-out infinite' }}>
        <rect x="430" y="140" width="250" height="64" rx="14" fill="var(--fg)" />
        <text x="450" y="168" fontFamily={MONO} fontSize="11" fill="var(--bg)" letterSpacing="1">Q · BRANCH QUERY</text>
        <rect x="450" y="182" width="130" height="6" rx="3" fill="var(--bg)" opacity=".5" />
      </g>
      <g style={{ animation: 'pv-pop 6s 1.2s ease-in-out infinite' }}>
        <rect x="430" y="222" width="250" height="112" rx="14" fill="var(--bg)" stroke="var(--line)" />
        <text x="450" y="250" fontFamily={MONO} fontSize="11" fill="var(--muted)" letterSpacing="1">ANSWER · NO QUEUE</text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x="450" y={266 + i * 16} width={190 - i * 40} height="6" rx="3" fill="var(--line)" />
        ))}
      </g>
      <Label x={56} y={80}>BANK BRANCH</Label>
      <Label x={56} y={508}>QUERIES ANSWERED · STREAMLIT</Label>
    </g>
  );
}

/** Computer vision: a scanned frame with a helmet detected. */
function Vision() {
  return (
    <g>
      <rect x="230" y="90" width="340" height="380" rx="10" fill="var(--bg)" stroke="var(--line)" />
      <circle cx="400" cy="250" r="54" fill="var(--fg)" opacity=".85" />
      <path d="M 344 246 a 56 56 0 0 1 112 0 z" fill="var(--bg)" stroke="var(--fg)" strokeWidth="3" />
      <rect x="336" y="244" width="128" height="8" rx="4" fill="var(--fg)" />
      <path d="M 300 440 a 100 110 0 0 1 200 0 z" fill="var(--fg)" opacity=".5" />
      <g style={{ animation: 'pv-blink 2.4s ease-in-out infinite' }} fill="none" stroke="var(--fg)" strokeWidth="3">
        <path d="M 316 190 v -26 h 26" />
        <path d="M 458 164 h 26 v 26" />
        <path d="M 316 310 v 26 h 26" transform="translate(0 -20)" />
        <path d="M 458 290 h 26 v -26" transform="translate(0 6)" />
      </g>
      <g style={{ animation: 'pv-scan 3s cubic-bezier(.65,0,.35,1) infinite alternate' }}>
        <rect x="230" y="90" width="340" height="44" fill="url(#beam)" />
        <rect x="230" y="133" width="340" height="1.5" fill="var(--fg)" />
      </g>
      <rect x="590" y="150" width="150" height="44" rx="22" fill="var(--fg)" />
      <text x="665" y="177" textAnchor="middle" fontFamily={MONO} fontSize="12" letterSpacing="2" fill="var(--bg)">HELMET</text>
      <Label x={56} y={80}>FRAME · DETECT · FLAG</Label>
      <Label x={56} y={508}>ROAD &amp; WORKPLACE SAFETY</Label>
    </g>
  );
}

/** Agent: a refund request in, a clear decision out. */
function Agent() {
  return (
    <g>
      <Dashed d="M 192 280 C 260 280, 280 280, 330 280" />
      <Dashed d="M 494 280 C 560 280, 560 170, 618 170" delay={0.3} />
      <Dashed d="M 494 280 C 560 280, 560 390, 618 390" delay={0.6} />
      <Pill x={110} y={280} label="REQUEST" w={164} />
      <Pill x={412} y={280} label="AGENT" solid />
      <Pill x={690} y={170} label="APPROVE" />
      <Pill x={690} y={390} label="DECLINE" />
      <g style={{ animation: 'pv-blink 2.4s ease-in-out infinite' }}>
        <circle cx="412" cy="226" r="5" fill="var(--fg)" />
      </g>
      <Label x={56} y={80}>CUSTOMER REFUND</Label>
      <Label x={56} y={508}>ONE CLEAR DECISION PER REQUEST</Label>
    </g>
  );
}

/** Code review: lines of code with bugs, smells and slow spots flagged. */
function Review() {
  const flags: Record<number, string> = { 2: 'BUG', 5: 'SMELL', 8: 'SLOW' };
  return (
    <g>
      <rect x="130" y="96" width="400" height="368" rx="8" fill="var(--bg)" stroke="var(--line)" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <rect x="156" y={124 + i * 30} width={[150, 220, 190, 120, 240, 170, 100, 210, 180, 140, 200][i]} height="8" rx="4" fill={flags[i] ? 'var(--fg)' : 'var(--line)'} style={flags[i] ? { animation: `pv-blink 3s ${i * 0.15}s ease-in-out infinite` } : undefined} />
          {flags[i] && (
            <g style={{ animation: `pv-pop 6s ${i * 0.2}s ease-in-out infinite` }}>
              <rect x="560" y={110 + i * 30} width="130" height="34" rx="17" fill="var(--fg)" />
              <text x="625" y={132 + i * 30} textAnchor="middle" fontFamily={MONO} fontSize="12" letterSpacing="2" fill="var(--bg)">{flags[i]}</text>
            </g>
          )}
        </g>
      ))}
      <g style={{ animation: 'pv-scan 3s cubic-bezier(.65,0,.35,1) infinite alternate' }}>
        <rect x="130" y="96" width="400" height="44" fill="url(#beam)" />
        <rect x="130" y="139" width="400" height="1.5" fill="var(--fg)" />
      </g>
      <Label x={56} y={80}>STATIC ANALYSIS · COMPLEXITY · AI</Label>
      <Label x={56} y={508}>BUGS · CODE SMELLS · SLOW CODE</Label>
    </g>
  );
}

/** Craft: artisan storefront tiles plus a tutorial. */
function Craft() {
  const shapes = [
    <circle key="c" cx="40" cy="38" r="22" />,
    <path key="t" d="M 40 14 L 64 60 L 16 60 Z" />,
    <rect key="r" x="18" y="16" width="44" height="44" rx="6" transform="rotate(45 40 38)" />,
    <path key="w" d="M 14 48 q 13 -30 26 0 t 26 0" fill="none" stroke="var(--fg)" strokeWidth="6" strokeLinecap="round" />,
    <circle key="d" cx="40" cy="38" r="22" fill="none" stroke="var(--fg)" strokeWidth="6" />,
  ];
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const x = 110 + (i % 3) * 140;
        const y = 130 + Math.floor(i / 3) * 150;
        return (
          <g key={i} transform={`translate(${x} ${y})`} style={{ animation: `pv-blink 4s ${i * 0.5}s ease-in-out infinite` }}>
            <rect width="120" height="110" rx="10" fill="var(--bg)" stroke="var(--fg)" strokeOpacity=".3" />
            <g transform="translate(20 4) scale(.9)" fill="var(--fg)">{shapes[i % shapes.length]}</g>
            <rect x="16" y="92" width="52" height="6" rx="3" fill="var(--line)" />
          </g>
        );
      })}
      <rect x="560" y="130" width="150" height="260" rx="12" fill="var(--bg)" stroke="var(--fg)" strokeOpacity=".5" strokeDasharray="6 8" style={{ animation: 'pv-dash 2s linear infinite' }} />
      <circle cx="635" cy="230" r="30" fill="var(--fg)" />
      <path d="M 626 216 L 650 230 L 626 244 Z" fill="var(--bg)" />
      <rect x="580" y="290" width="110" height="7" rx="3.5" fill="var(--line)" />
      <rect x="580" y="308" width="80" height="7" rx="3.5" fill="var(--line)" />
      <Label x={56} y={80}>RURAL ARTISANS · HANDICRAFTS</Label>
      <Label x={56} y={508}>SHOP · LEARN TRADITIONAL SKILLS</Label>
    </g>
  );
}

/** Assistant: a question matched against the knowledge base, then answered. */
function Santa() {
  return (
    <g>
      <Dashed d="M 224 280 C 260 280, 280 280, 318 280" />
      <Dashed d="M 482 280 C 520 280, 540 280, 576 280" delay={0.4} />
      <Pill x={142} y={280} label="QUESTION" />
      <Pill x={400} y={280} label="S.A.N.T.A" solid />
      <Pill x={658} y={280} label="ANSWER" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={310 + i * 40} y="390" width="20" height="56" rx="4" fill="var(--fg)" style={{ animation: `pv-blink 3s ${i * 0.3}s ease-in-out infinite` }} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={355 + i * 14} y={180 - [14, 30, 48, 62, 44, 28, 16][i] / 2} width="6" height={[14, 30, 48, 62, 44, 28, 16][i]} rx="3" fill="var(--fg)" style={{ animation: `pv-blink 1.8s ${i * 0.15}s ease-in-out infinite` }} />
      ))}
      <Label x={56} y={80}>VOICE · CHAT · DESKTOP CONTROL</Label>
      <Label x={56} y={508}>OWN KNOWLEDGE BASE · NO API KEY</Label>
    </g>
  );
}
