import type { ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'

/** An error message: the danger colour always comes with its icon. */
export function ErrorText({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="flex items-start gap-2 text-sm text-destructive">
      <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  )
}
