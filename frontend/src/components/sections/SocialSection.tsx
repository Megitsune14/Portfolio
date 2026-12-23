import { useFetch } from '@/hooks/useFetch'
import { useTranslation } from '@/i18n/I18nProvider'
import { getPortfolioSocial } from '@/lib/api'
import { pickLocalized, pickOptionalLocalized } from '@/lib/localized'
import { SocialCard } from './PortfolioCardUi'
import { Section, SectionMessage } from './Section'

export function SocialSection() {
  const { t, locale } = useTranslation()
  const { data: links, loading, error } = useFetch(getPortfolioSocial)

  return (
    <Section id="social" title={t('social.title')} subtitle={t('social.subtitle')}>
      {loading ? (
        <div className="mg-socials">
          {Array.from({ length: 12 }, (_, i) => (
            <SocialCard
              key={i}
              loading
              name={i === 3 ? 'League of Legends' : 'Lorem'}
              brand=""
              username="megitsune14"
            />
          ))}
        </div>
      ) : error ? (
        <SectionMessage>{t('social.unavailable')}</SectionMessage>
      ) : !links?.length ? (
        <SectionMessage>{t('social.empty')}</SectionMessage>
      ) : (
        <div className="mg-socials">
          {links.map((link) => (
            <SocialCard
              key={link.id}
              name={pickLocalized(link.name, locale)}
              brand={link.name.en || link.name.fr}
              username={pickOptionalLocalized(link.username, locale)}
              url={link.url}
              icon={link.icon}
            />
          ))}
        </div>
      )}
    </Section>
  )
}
