import type { ReactNode } from 'react'

export function SectionDivider() {
  return (
    <div className="mg-wrap" aria-hidden>
      <div className="mg-divider">
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M12 0Q13.9 10.1 24 12Q13.9 13.9 12 24Q10.1 13.9 0 12Q10.1 10.1 12 0Z"
          />
        </svg>
      </div>
    </div>
  )
}

export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <>
      <SectionDivider />
      <section id={id} className="mg-wrap mg-section">
        <div className="mg-section__head" data-sky-quiet="">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        {children}
      </section>
    </>
  )
}

export function SectionMessage({ children }: { children: ReactNode }) {
  return (
    <div className="mg-card">
      <p>{children}</p>
    </div>
  )
}

/** Holds the place of a card while its data loads. */
export function CardPlaceholder({ height, className = '' }: { height: number; className?: string }) {
  return <div aria-hidden className={`mg-card mg-placeholder ${className}`} style={{ minHeight: height }} />
}
