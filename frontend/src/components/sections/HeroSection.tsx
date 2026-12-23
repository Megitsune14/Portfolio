import { useTranslation } from '@/i18n/I18nProvider'
import { BIRTH_DATE, getAge } from '@/lib/age'
import { ASSETS } from '@/lib/assets'

export function HeroSection() {
  const { t } = useTranslation()

  return (
    <header className="mg-wrap mg-hero">
      <div className="mg-hero__say" data-sky-quiet="">
        <h1>{t('hero.title')}</h1>
        <p className="mg-hero__role">{t('hero.subtitle')}</p>
        <p className="mg-hero__bio">{t('hero.bio', { age: getAge(BIRTH_DATE) })}</p>
      </div>
      <div className="mg-hero__avatar">
        <img src={ASSETS.profileImage} alt={t('hero.avatarAlt')} width={512} height={512} />
      </div>
    </header>
  )
}
