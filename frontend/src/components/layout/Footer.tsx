import { useTranslation } from '@/i18n/I18nProvider'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="mg-footer">
      <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
    </footer>
  )
}
