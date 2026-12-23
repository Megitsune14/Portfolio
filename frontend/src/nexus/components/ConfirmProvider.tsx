import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { EventDialog } from '@/components/ds/events'

type Confirm = (message: string) => Promise<boolean>

const ConfirmContext = createContext<Confirm | null>(null)

/** Asks before a deletion. Resolves to `true` only when the user accepts. */
export function useConfirm(): Confirm {
  const confirm = useContext(ConfirmContext)
  if (!confirm) throw new Error('useConfirm must be used inside ConfirmProvider')
  return confirm
}

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)
  const resolveRef = useRef<((accepted: boolean) => void) | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const confirm = useCallback<Confirm>((nextMessage) => {
    resolveRef.current?.(false)
    setMessage(nextMessage)
    return new Promise((resolve) => {
      resolveRef.current = resolve
    })
  }, [])

  function settle(accepted: boolean) {
    resolveRef.current?.(accepted)
    resolveRef.current = null
    setMessage(null)
  }

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <DialogPrimitive.Root open={message !== null} onOpenChange={(open) => !open && settle(false)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/80" />
          <DialogPrimitive.Content
            ref={contentRef}
            className="fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 outline-none"
            onOpenAutoFocus={(event) => {
              // the safe answer gets the focus, not the deletion
              event.preventDefault()
              contentRef.current?.querySelector<HTMLElement>('.mg-round--decline')?.focus()
            }}
          >
            <EventDialog
              tone="danger"
              title={
                <DialogPrimitive.Title asChild>
                  <span>Supprimer ?</span>
                </DialogPrimitive.Title>
              }
              acceptLabel="Supprimer"
              declineLabel="Garder"
              onAccept={() => settle(true)}
              onDecline={() => settle(false)}
            >
              <DialogPrimitive.Description className="break-words">{message}</DialogPrimitive.Description>
            </EventDialog>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </ConfirmContext.Provider>
  )
}
