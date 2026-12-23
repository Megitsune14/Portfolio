import { Icon } from '@/components/ds/Glyph'
import { useTheme } from '@/hooks/useTheme'
import { useTranslation } from '@/i18n/I18nProvider'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const { t } = useTranslation()

  return (
    <button
      type="button"
      className="mg-icon-btn"
      onClick={toggleTheme}
      aria-label={isDark ? t('theme.light') : t('theme.dark')}
    >
      <Icon name={isDark ? 'sun' : 'moon'} />
    </button>
  )
}
