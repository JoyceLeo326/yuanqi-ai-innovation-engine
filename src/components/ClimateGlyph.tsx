type ClimateGlyphName = 'sun' | 'cloud' | 'rain' | 'sound' | 'quiet' | 'leaf' | 'spark'

export function ClimateGlyph({ className, name }: { className?: string; name: ClimateGlyphName }) {
  const common = {
    'aria-hidden': true,
    className,
    fill: 'none',
    role: 'presentation',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.8,
    viewBox: '0 0 24 24',
  }

  if (name === 'sun') {
    return <svg {...common}><circle cx="12" cy="12" r="3.6" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" /></svg>
  }

  if (name === 'cloud') {
    return <svg {...common}><path d="M6.5 17.8h10.4a4.1 4.1 0 0 0 .1-8.2 5.6 5.6 0 0 0-10.7 1.6 3.3 3.3 0 0 0 .2 6.6Z" /><path d="M8.4 20.5h7.2" opacity=".55" /></svg>
  }

  if (name === 'rain') {
    return <svg {...common}><path d="M6.2 13.8h11a3.7 3.7 0 0 0 .1-7.4A5.2 5.2 0 0 0 7.4 8 3 3 0 0 0 6.2 13.8Z" /><path d="m8 17-1 2.4M12 17l-1 2.4M16 17l-1 2.4" /></svg>
  }

  if (name === 'sound' || name === 'quiet') {
    return <svg {...common}><path d="M5 10h3l4-3.4v10.8L8 14H5v-4Z" />{name === 'sound' ? <><path d="M15 9.2a4.1 4.1 0 0 1 0 5.6" /><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4" /></> : <path d="m16 10 4 4m0-4-4 4" />}</svg>
  }

  if (name === 'leaf') {
    return <svg {...common}><path d="M19.5 4.5C12.2 4.7 7 7.5 6.2 12.2c-.5 3 1.5 5.5 4.4 5.4 5.2-.2 7.7-6.3 8.9-13.1Z" /><path d="M4 20c3.2-5.6 6.6-8.8 11.7-11.2" /></svg>
  }

  return <svg {...common}><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m18.5 16 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" /></svg>
}
