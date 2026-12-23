import { CardPlaceholder } from '@/components/sections/Section'
import {
  BrandTile,
  LiveCard,
  LiveFact,
  LiveLabel,
  LiveRule,
} from '@/components/stats/LiveCard'
import { useFetch } from '@/hooks/useFetch'
import { useTranslation } from '@/i18n/I18nProvider'
import { getRiotStats } from '@/lib/api'
import { BRAND_GLYPHS } from '@/lib/brandGlyphs'
import { formatRankLabel } from '@/lib/lol'

export function LoLCard() {
  const { t, locale } = useTranslation()
  const { data, error, loading } = useFetch(getRiotStats)

  if (loading) return <CardPlaceholder height={451} />

  const tile = <BrandTile glyph={BRAND_GLYPHS.leagueoflegends} />

  if (error || !data) {
    return (
      <LiveCard before={tile} title={t('stats.lol.title')}>
        <p>{t('stats.lol.unavailable')}</p>
      </LiveCard>
    )
  }

  const { rank, topMastery } = data
  const champions = topMastery.champions.slice(0, 5)
  const number = (value: number) => value.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US')

  return (
    <LiveCard
      before={tile}
      title={t('stats.lol.title')}
      subtitle={data.riotId}
      after={
        <div className="mg-stat__level">
          <LiveLabel>{t('stats.lol.level')}</LiveLabel>
          <p>{data.summonerLevel}</p>
        </div>
      }
    >
      <div className="mg-stat__trio">
        <LiveFact label={t('stats.lol.mastery')}>{number(topMastery.totalLevel)}</LiveFact>
        <LiveFact label={t('stats.lol.points')}>{number(topMastery.totalPoints)}</LiveFact>
        <LiveFact label={t('stats.lol.rank')}>
          {rank ? formatRankLabel(rank) : t('stats.lol.unranked')}
        </LiveFact>
        {rank && (
          <>
            <LiveFact label={t('stats.lol.lp')}>{rank.lp}</LiveFact>
            <LiveFact label={t('stats.lol.record')}>{`${rank.wins} / ${rank.losses}`}</LiveFact>
            <LiveFact label={t('stats.lol.winRate')}>{rank.winRate}</LiveFact>
          </>
        )}
      </div>
      {champions.length > 0 && (
        <>
          <LiveRule />
          <LiveLabel>{t('stats.lol.topChampions')}</LiveLabel>
          <ul className="mg-stat__list">
            {champions.map((champion, index) => (
              <li key={champion.championId} className="mg-champion__row">
                <span className="mg-champion__rank">{index + 1}</span>
                <span className="mg-champion__name">{champion.championName}</span>
                <span className="mg-champion__mastery">
                  {t('stats.lol.championMastery', { level: champion.masteryLevel })}
                </span>
                <span className="mg-champion__points">{number(champion.masteryPoints)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </LiveCard>
  )
}
