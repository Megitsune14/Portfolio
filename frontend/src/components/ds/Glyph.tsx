import type { ReactNode } from 'react'
import type { BrandGlyph } from '@/lib/brandGlyphs'

export const ICONS = {
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
  language: 'M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M4 12.5l5.5 5.5L20 6.5',
  alert: 'M12 3l10 18H2zM12 10v5M12 18v.01',
  star: 'M12 2c1 6.5 3.5 9 10 10-6.5 1-9 3.5-10 10-1-6.5-3.5-9-10-10 6.5-1 9-3.5 10-10z',
  link: 'M15 3h6v6M10 14L21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
} as const

export type IconName = keyof typeof ICONS

/** Line icon of the design system: 24px grid, 2px stroke, round ends. */
export function Icon({
  name,
  size = 16,
  className,
  children,
}: {
  name?: IconName
  size?: number
  className?: string
  children?: ReactNode
}) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ flex: 'none' }}
    >
      {name ? <path d={ICONS[name]} /> : children}
    </svg>
  )
}

export function BrandIcon({ glyph, size = 22 }: { glyph: BrandGlyph; size?: number }) {
  if (glyph.stroke) {
    return (
      <Icon size={size}>
        <path d={glyph.d} />
      </Icon>
    )
  }
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ flex: 'none' }}>
      <path d={glyph.d} />
    </svg>
  )
}
