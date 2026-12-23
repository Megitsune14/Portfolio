import type { ReactNode } from 'react'
import { BrandIcon } from '@/components/ds/Glyph'
import type { BrandGlyph } from '@/lib/brandGlyphs'

/** Building blocks of the three live cards on the home page. */

export function BrandTile({ glyph }: { glyph: BrandGlyph }) {
  return (
    <span className="mg-tile">
      <BrandIcon glyph={glyph} />
    </span>
  )
}

export function LiveCard({
  before,
  title,
  subtitle,
  after,
  children,
}: {
  before?: ReactNode
  title: string
  subtitle?: string
  after?: ReactNode
  children: ReactNode
}) {
  return (
    <article className="mg-card mg-stat">
      <div className="mg-stat__head">
        {before}
        <div className="mg-stat__title">
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {after}
      </div>
      <LiveRule />
      {children}
    </article>
  )
}

export function LiveRule() {
  return <div className="mg-stat__rule" />
}

export function LiveLabel({ children }: { children: ReactNode }) {
  return <p className="mg-stat__label">{children}</p>
}

export function LiveFact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <LiveLabel>{label}</LiveLabel>
      <p className="mg-stat__value">{children}</p>
    </div>
  )
}

export function LiveBar({ percent }: { percent: number }) {
  return (
    <div aria-hidden className="mg-bar">
      <div style={{ width: `${percent}%` }} />
    </div>
  )
}
