import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@/components/ds/Glyph'
import { BadAppleTrigger } from '@/components/easter-egg/BadAppleEasterEgg'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { LanguageToggle } from '@/components/layout/LanguageToggle'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useNexusSession } from '@/hooks/useNexusSession'
import { useTranslation } from '@/i18n/I18nProvider'

const navItems = [
  { key: 'nav.home', id: 'home' },
  { key: 'nav.projects', id: 'projects' },
  { key: 'nav.social', id: 'social' },
  { key: 'nav.stats', id: 'stats' },
] as const

export function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const active = useActiveSection()
  const { isAuthenticated, isLoading } = useNexusSession()
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      burgerRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="mg-nav">
      <nav aria-label={t('nav.label')} className="mg-nav__bar">
        <a href="#home" className="mg-nav__brand">
          {t('hero.title')}
        </a>
        <div className="mg-nav__links" data-open={open}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={close}
            >
              {t(item.key)}
            </a>
          ))}
          {!isLoading && isAuthenticated && (
            <Link to="/nexus" onClick={close}>
              {t('nav.nexus')}
            </Link>
          )}
        </div>
        <div className="mg-nav__tools">
          <BadAppleTrigger />
          <ThemeToggle />
          <LanguageToggle />
          <button
            ref={burgerRef}
            type="button"
            className="mg-icon-btn mg-nav__burger"
            aria-label={t('nav.menu')}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon>
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </Icon>
          </button>
        </div>
      </nav>
    </div>
  )
}
