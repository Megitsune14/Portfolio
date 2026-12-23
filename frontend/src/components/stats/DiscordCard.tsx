import { CardPlaceholder } from '@/components/sections/Section'
import { BrandTile, LiveCard, LiveFact, LiveLabel, LiveRule } from '@/components/stats/LiveCard'
import { useFetch } from '@/hooks/useFetch'
import { useTranslation } from '@/i18n/I18nProvider'
import { getDiscordProfile } from '@/lib/api'
import { BRAND_GLYPHS } from '@/lib/brandGlyphs'

export function DiscordCard() {
  const { t, locale } = useTranslation()
  const { data, error, loading } = useFetch(getDiscordProfile)

  if (loading) return <CardPlaceholder height={440} />

  const header = {
    before: <BrandTile glyph={BRAND_GLYPHS.discord} />,
    title: t('stats.discord.title'),
    subtitle: t('stats.discord.subtitle'),
  }

  if (error || !data) {
    return (
      <LiveCard {...header}>
        <p>{t('stats.discord.unavailable')}</p>
      </LiveCard>
    )
  }

  const createdAt = new Date(data.accountCreatedAt).toLocaleDateString(
    locale === 'fr' ? 'fr-FR' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' },
  )
  const badges = data.badges.map((badge) => badge.label)
  if (data.premiumLabel && data.premiumType !== 'none') badges.push(data.premiumLabel)

  return (
    <LiveCard {...header}>
      <div className="mg-profile">
        {data.bannerUrl && <img src={data.bannerUrl} alt="" className="mg-profile__banner" />}
        <div className="mg-profile__who">
          <img src={data.avatarUrl} alt="" className="mg-profile__avatar" />
          <div className="mg-profile__text">
            <p className="mg-profile__name">{data.displayName}</p>
            <p className="mg-profile__handle">{data.handle}</p>
          </div>
        </div>
      </div>
      <div className="mg-stat__duo">
        <LiveFact label={t('stats.discord.created')}>{createdAt}</LiveFact>
        {data.primaryGuildTag && (
          <LiveFact label={t('stats.discord.guildTag')}>{data.primaryGuildTag}</LiveFact>
        )}
      </div>
      {badges.length > 0 && (
        <>
          <LiveRule />
          <div className="mg-stat__badges">
            <LiveLabel>{t('stats.discord.badges')}</LiveLabel>
            <div className="mg-project__tags">
              {badges.map((badge) => (
                <span key={badge} className="mg-badge">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </LiveCard>
  )
}
