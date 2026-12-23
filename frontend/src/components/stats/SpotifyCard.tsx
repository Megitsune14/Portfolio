import { useCallback, useEffect, useRef, type ReactNode } from 'react'
import { Icon } from '@/components/ds/Glyph'
import { CardPlaceholder } from '@/components/sections/Section'
import {
  BrandTile,
  LiveBar,
  LiveCard,
  LiveFact,
  LiveLabel,
  LiveRule,
} from '@/components/stats/LiveCard'
import { useFetch } from '@/hooks/useFetch'
import { useSpotifyNowPlaying } from '@/hooks/useSpotifyNowPlaying'
import { useTranslation } from '@/i18n/I18nProvider'
import { getSpotifyRecent } from '@/lib/api'
import { BRAND_GLYPHS } from '@/lib/brandGlyphs'
import { formatPlayedAgo } from '@/lib/formatPlayedAgo'
import { formatTime } from '@/lib/formatTime'

function Track({
  name,
  artist,
  image,
  after,
}: {
  name: string
  artist?: string
  image?: string
  after?: ReactNode
}) {
  return (
    <>
      <span className="mg-tile mg-tile--sm">
        {image ? <img src={image} alt="" /> : <Icon name="music" size={18} />}
      </span>
      <span className="mg-track__text">
        <span className="mg-track__name">{name}</span>
        <span className="mg-track__artist">{artist}</span>
      </span>
      {after && <span className="mg-track__when">{after}</span>}
    </>
  )
}

export function SpotifyCard() {
  const { t } = useTranslation()
  const {
    data: recent,
    error: recentError,
    loading: recentLoading,
    refetch: refetchRecent,
  } = useFetch(() => getSpotifyRecent(3), { refetchInterval: 30000 })
  const recentRefreshRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const scheduleRecentRefresh = useCallback(() => {
    if (recentRefreshRef.current) clearTimeout(recentRefreshRef.current)
    recentRefreshRef.current = setTimeout(refetchRecent, 3000)
  }, [refetchRecent])

  useEffect(() => {
    return () => {
      if (recentRefreshRef.current) clearTimeout(recentRefreshRef.current)
    }
  }, [])

  const nowPlaying = useSpotifyNowPlaying({
    onTrackChange: scheduleRecentRefresh,
    onTrackEnd: scheduleRecentRefresh,
  })

  if (nowPlaying.loading || recentLoading) return <CardPlaceholder height={410} />

  const now = nowPlaying.snapshot
  const tracks = recent?.tracks ?? []
  const failed = Boolean(nowPlaying.error ?? recentError)
  const authenticated = now?.authenticated ?? recent?.authenticated ?? false

  const header = {
    before: <BrandTile glyph={BRAND_GLYPHS.spotify} />,
    title: t('stats.spotify.title'),
    subtitle: t('stats.spotify.subtitle'),
  }

  if (failed || !authenticated) {
    return (
      <LiveCard {...header}>
        <p>{failed ? t('stats.spotify.unavailable') : t('stats.spotify.notConnected')}</p>
      </LiveCard>
    )
  }

  return (
    <LiveCard {...header}>
      {now?.name ? (
        <>
          <LiveLabel>
            {now.isPlaying ? t('stats.spotify.nowPlaying') : t('stats.spotify.paused')}
          </LiveLabel>
          <div className="mg-champion">
            <div className="mg-track">
              <Track
                name={now.name}
                artist={now.artist}
                image={now.image}
                after={
                  now.duration !== undefined &&
                  `${formatTime(nowPlaying.displayProgress)} / ${formatTime(now.duration)}`
                }
              />
            </div>
            {now.duration !== undefined && <LiveBar percent={nowPlaying.progressPercent} />}
          </div>
        </>
      ) : (
        <LiveFact label={t('stats.spotify.nowPlaying')}>{t('stats.spotify.nothingPlaying')}</LiveFact>
      )}
      {tracks.length > 0 && (
        <>
          <LiveRule />
          <LiveLabel>{t('stats.spotify.recent')}</LiveLabel>
          <ul className="mg-stat__list">
            {tracks.map((track, index) => (
              <li key={`${track.name}-${index}`} className="mg-track">
                <Track
                  name={track.name}
                  artist={track.artist}
                  after={track.playedAt && formatPlayedAgo(track.playedAt, t)}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </LiveCard>
  )
}
