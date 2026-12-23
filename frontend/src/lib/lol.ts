import type { RiotRank } from '@/types/api'

export function formatRankTier(tier: string) {
  return tier.charAt(0) + tier.slice(1).toLowerCase()
}

/** These tiers have no division (Riot always returns "I"). */
const APEX_TIERS = ['MASTER', 'GRANDMASTER', 'CHALLENGER']

export function formatRankLabel(rank: RiotRank) {
  if (APEX_TIERS.includes(rank.tier)) return formatRankTier(rank.tier)
  return `${formatRankTier(rank.tier)} ${rank.division}`
}
