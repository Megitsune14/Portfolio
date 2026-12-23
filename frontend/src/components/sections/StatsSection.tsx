import { Section } from '@/components/sections/Section'
import { DiscordCard } from '@/components/stats/DiscordCard'
import { LoLCard } from '@/components/stats/LoLCard'
import { SpotifyCard } from '@/components/stats/SpotifyCard'
import { useTranslation } from '@/i18n/I18nProvider'

export function StatsSection() {
  const { t } = useTranslation()

  return (
    <Section id="stats" title={t('stats.title')} subtitle={t('stats.subtitle')}>
      <div className="mg-stats">
        <DiscordCard />
        <SpotifyCard />
        <LoLCard />
      </div>
    </Section>
  )
}
