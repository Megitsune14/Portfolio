import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function StatItem({
  label,
  value,
  highlight,
  className,
}: {
  label: string
  value: ReactNode
  highlight?: boolean
  className?: string
}) {
  return (
    <div className={cn('rounded-[12px] border border-border p-4', className)}>
      <p className="text-[13px]/[18px] font-semibold text-muted-foreground">{label}</p>
      <div
        className={cn(
          'mt-1 font-bold tabular-nums',
          highlight ? 'text-[32px]/10 text-accent' : 'text-xl/7',
        )}
      >
        {value}
      </div>
    </div>
  )
}

export function StatGrid({
  children,
  cols = 2,
}: {
  children: ReactNode
  cols?: 2 | 3 | 4 | 5
}) {
  return (
    <div
      className={cn(
        'grid gap-3',
        cols === 2 && 'sm:grid-cols-2',
        cols === 3 && 'sm:grid-cols-3',
        cols === 4 && 'sm:grid-cols-2 lg:grid-cols-4',
        cols === 5 && 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
      )}
    >
      {children}
    </div>
  )
}
