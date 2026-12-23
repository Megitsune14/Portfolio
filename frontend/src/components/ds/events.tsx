import { cloneElement, useId, type ReactElement, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Icon, type IconName } from './Glyph'

/** A short explanation on hover or keyboard focus. Wrap exactly one focusable element. */
export function Tooltip({
  title,
  text,
  className,
  children,
}: {
  title?: string
  text?: ReactNode
  className?: string
  children: ReactElement<{ 'aria-describedby'?: string }>
}) {
  const id = useId()
  return (
    <span className={cn('mg-tip', className)}>
      {cloneElement(children, { 'aria-describedby': id })}
      <span role="tooltip" id={id} className="mg-tip__bubble mg-cut">
        {title && <b>{title}</b>}
        {text}
      </span>
    </span>
  )
}

/** The accept or decline panel. The page provides the overlay and the focus trap. */
export function EventDialog({
  title,
  tone = 'default',
  acceptLabel,
  declineLabel,
  onAccept,
  onDecline,
  className,
  children,
}: {
  title: ReactNode
  tone?: 'default' | 'danger'
  acceptLabel: string
  declineLabel?: string
  onAccept: () => void
  /** Leave out when there is nothing to refuse. */
  onDecline?: () => void
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn('mg-dialog mg-cut', tone === 'danger' && 'mg-dialog--danger', className)}>
      <h2 className="mg-dialog__title">{title}</h2>
      <div className="mg-dialog__body">{children}</div>
      <div className="mg-dialog__actions">
        <button type="button" className="mg-round mg-round--accept" onClick={onAccept}>
          <i>
            <Icon name="check" className="mg-icon" />
          </i>
          {acceptLabel}
        </button>
        {onDecline && (
          <button type="button" className="mg-round mg-round--decline" onClick={onDecline}>
            <i>
              <Icon name="close" className="mg-icon" />
            </i>
            {declineLabel}
          </button>
        )}
      </div>
    </div>
  )
}

type ToastTone = 'info' | 'approve' | 'error'

const TOAST_ICONS: Record<ToastTone, IconName> = { info: 'star', approve: 'check', error: 'alert' }

/** A short message after something happened. */
export function EventToast({
  title,
  tone = 'info',
  className,
  children,
}: {
  title: string
  tone?: ToastTone
  className?: string
  children?: ReactNode
}) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('mg-toast mg-cut', `mg-toast--${tone}`, className)}
    >
      <Icon name={TOAST_ICONS[tone]} className="mg-icon" />
      <div>
        <b>{title}</b>
        {children && <span>{children}</span>}
      </div>
    </div>
  )
}

/** The full-width announcement, for a rare moment: six words at most. */
export function EventBanner({
  kicker,
  className,
  children,
}: {
  kicker?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn('mg-banner', className)}>
      <p className="mg-banner__text">
        {kicker && <span className="mg-banner__kicker">{kicker}</span>}
        {children}
      </p>
    </div>
  )
}
