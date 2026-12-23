import { Icon } from '@/components/ds/Glyph'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useTranslation } from '@/i18n/I18nProvider'
import type { Locale } from '@/i18n/types'

export function LanguageToggle() {
  const { locale, setLocale, t } = useTranslation()

  const options: { value: Locale; label: string }[] = [
    { value: 'en', label: t('lang.en') },
    { value: 'fr', label: t('lang.fr') },
  ]

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button type="button" className="mg-icon-btn" aria-label={t('lang.label')}>
          <Icon name="language" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8}>
        {options.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => setLocale(option.value)}
            aria-current={locale === option.value ? 'true' : undefined}
            className={locale === option.value ? 'text-accent' : undefined}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
