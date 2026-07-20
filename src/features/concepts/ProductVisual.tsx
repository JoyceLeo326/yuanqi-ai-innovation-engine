import type { CandidateProduct } from './demo-candidates'

export function ProductVisual({ candidate, compact = false }: { candidate: CandidateProduct; compact?: boolean }) {
  const gradientId = `${candidate.id}-gradient`
  const glowId = `${candidate.id}-glow`

  return (
    <svg
      aria-label={`${candidate.name}原创包装概念视觉`}
      className={compact ? 'product-visual compact' : 'product-visual'}
      role="img"
      viewBox="0 0 260 300"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={candidate.visual.accent} />
          <stop offset="54%" stopColor={candidate.visual.primary} />
          <stop offset="100%" stopColor={candidate.visual.secondary} />
        </linearGradient>
        <filter id={glowId} height="160%" width="160%" x="-30%" y="-30%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <ellipse cx="130" cy="267" fill={candidate.visual.primary} filter={`url(#${glowId})`} opacity="0.2" rx="70" ry="14" />
      <circle cx="54" cy="58" fill="none" r="18" stroke={candidate.visual.primary} strokeWidth="2" opacity="0.42" />
      <circle cx="213" cy="93" fill={candidate.visual.accent} opacity="0.35" r="10" />
      <circle cx="38" cy="170" fill={candidate.visual.primary} opacity="0.25" r="7" />
      <rect fill="#dbe4df" height="16" rx="4" width="74" x="93" y="22" />
      <rect fill={`url(#${gradientId})`} height="218" rx="33" stroke="#ffffff" strokeOpacity="0.38" width="104" x="78" y="34" />
      <path d="M80 91 C112 68 148 116 181 88 L181 215 C148 240 111 198 79 224 Z" fill="#07120f" opacity="0.72" />
      {candidate.visual.motif === 'plum' ? (
        <g>
          <circle cx="130" cy="123" fill={candidate.visual.primary} r="24" />
          <path d="M130 97 C136 84 148 82 155 87 C148 96 139 100 130 97 Z" fill={candidate.visual.secondary} />
          <circle cx="111" cy="160" fill="none" r="9" stroke={candidate.visual.accent} strokeWidth="3" />
          <circle cx="151" cy="177" fill="none" r="6" stroke={candidate.visual.accent} strokeWidth="2" />
        </g>
      ) : candidate.visual.motif === 'peach' ? (
        <g>
          <path d="M130 96 C92 108 99 153 130 159 C161 153 168 108 130 96 Z" fill={candidate.visual.primary} />
          <path d="M130 98 C125 119 126 139 130 156" fill="none" stroke={candidate.visual.secondary} strokeWidth="3" />
          <path d="M132 96 C141 82 154 85 159 91 C151 99 141 101 132 96 Z" fill={candidate.visual.secondary} />
        </g>
      ) : (
        <g>
          <circle cx="130" cy="127" fill={candidate.visual.secondary} r="27" />
          <circle cx="130" cy="127" fill={candidate.visual.accent} r="18" />
          <path d="M130 99 C134 84 147 83 154 88 C148 96 140 100 130 99 Z" fill={candidate.visual.primary} />
          <path d="M102 163 L115 149 L123 166 L139 148 L153 165 L165 151" fill="none" stroke={candidate.visual.primary} strokeWidth="4" />
        </g>
      )}
      <g aria-hidden="true" transform="translate(101 184)">
        <circle cx="7" cy="7" fill="#f4fff9" r="7" />
        <text fill="#0a2118" fontFamily="sans-serif" fontSize="7" fontWeight="900" textAnchor="middle" x="7" y="9.5">気</text>
        <text fill="#f4fff9" fontFamily="sans-serif" fontSize="8" fontWeight="800" letterSpacing="1" x="18" y="10">元气森林</text>
      </g>
      <g aria-hidden="true" transform="translate(100 204)">
        <circle cx="7" cy="7" fill="none" r="6.3" stroke={candidate.visual.accent} strokeWidth="1" />
        <path d="M2.5 8c2-2.6 3.6-2.6 5.5 0s3.8 2.6 5.5 0" fill="none" stroke={candidate.visual.accent} strokeLinecap="round" strokeWidth="1.1" />
        <text fill={candidate.visual.accent} fontFamily="sans-serif" fontSize="12" fontWeight="800" letterSpacing="1" x="18" y="10.5">轻气候</text>
      </g>
      <text fill="#e8f2ed" fontFamily="monospace" fontSize="7" letterSpacing="1" textAnchor="middle" x="130" y="235">
        CONCEPT STUDY / NOT FOR SALE
      </text>
    </svg>
  )
}
