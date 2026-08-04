import { assetUrl } from '../lib/assets'

type MarkProps = {
  className?: string
  compact?: boolean
  inverted?: boolean
}

export function GenkiForestOfficialMark({ className = '', inverted = false }: Omit<MarkProps, 'compact'>) {
  return (
    <span
      aria-label="元气森林"
      className={`genki-official-mark${inverted ? ' is-inverted' : ''}${className ? ` ${className}` : ''}`}
      role="img"
    >
      <img alt="" decoding="async" src={assetUrl('/brand/yuanqi-forest-official-transparent.png')} />
    </span>
  )
}

export function LightClimateMark({ className = '', compact = false, inverted = false }: MarkProps) {
  return (
    <span
      aria-label="轻气候 Light Climate"
      className={`light-climate-mark${compact ? ' is-compact' : ''}${inverted ? ' is-inverted' : ''}${className ? ` ${className}` : ''}`}
      role="img"
    >
      <svg aria-hidden="true" className="light-climate-mark__wind" viewBox="0 0 120 82">
        <path d="M9 27C29 16 46 18 58 24c11 6 21 7 34 0" />
        <path d="M21 54c15-8 31-7 43 0 13 7 27 7 46-4" />
        <path d="M85 12c7 1 12 5 15 11" />
        <circle cx="15" cy="42" r="2.5" />
        <circle cx="105" cy="36" r="1.8" />
      </svg>
      <span className="light-climate-mark__zh">
        <strong className="light-climate-mark__light">轻</strong>
        <strong className="light-climate-mark__climate">气候</strong>
      </span>
      <small>LIGHT CLIMATE</small>
    </span>
  )
}
