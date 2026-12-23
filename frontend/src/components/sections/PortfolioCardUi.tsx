import { BrandIcon, Icon } from '@/components/ds/Glyph'
import { resolvePublicAssetUrl } from '@/lib/assets'
import { BRAND_GLYPHS, findBrandGlyph } from '@/lib/brandGlyphs'
import { cn } from '@/lib/utils'

/** One line per category, e.g. "Backend : Node.js, Hono". */
function parseProjectStack(techStack: string) {
  return techStack
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const colon = line.indexOf(':')
      if (colon === -1) return { category: null, tags: [line] }

      return {
        category: line.slice(0, colon).trim(),
        tags: line
          .slice(colon + 1)
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
      }
    })
}

function StackTag({ tag }: { tag: string }) {
  // a state rather than a technology
  if (/^(in progress|en cours)$/i.test(tag)) {
    return (
      <span className="mg-badge mg-badge--outline">
        {tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase()}
      </span>
    )
  }
  return <span className="mg-badge">{tag}</span>
}

function isGitHub(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '') === 'github.com'
  } catch {
    return false
  }
}

export function ProjectCard({
  title,
  description,
  techStack,
  imageUrl,
  links,
  featured,
  loading,
}: {
  title: string
  description: string
  techStack: string
  imageUrl?: string
  links: { label: string; url: string }[]
  featured?: boolean
  loading?: boolean
}) {
  const stack = parseProjectStack(techStack)

  const about = (
    <>
      {imageUrl && <img src={resolvePublicAssetUrl(imageUrl)} alt="" className="mg-project__cover" />}
      <h3>{title}</h3>
      {description && <p className="mg-project__text">{description}</p>}
    </>
  )

  const side = (
    <>
      {stack.length > 0 && (
        <div className="mg-project__stack">
          {stack.map((row) => (
            <div key={`${row.category}-${row.tags.join()}`} className="mg-project__row">
              {row.category && <p>{row.category}</p>}
              <div className="mg-project__tags">
                {row.tags.map((tag) => (
                  <StackTag key={tag} tag={tag} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {links.length > 0 && (
        <div className="mg-project__links">
          {links.map((link) => (
            <a
              key={`${link.label}-${link.url}`}
              className="mg-out"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isGitHub(link.url) ? (
                <BrandIcon glyph={BRAND_GLYPHS.github} size={16} />
              ) : (
                <Icon name="link" />
              )}
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  )

  return (
    <article
      aria-hidden={loading}
      className={cn('mg-card mg-project', featured && 'mg-project--big', loading && 'mg-placeholder')}
    >
      {featured ? (
        <>
          <div className="mg-project__about">{about}</div>
          <div className="mg-project__side">{side}</div>
        </>
      ) : (
        <>
          {about}
          {side}
        </>
      )}
    </article>
  )
}

export function SocialCard({
  name,
  brand,
  username,
  url,
  icon,
  loading,
}: {
  name: string
  /** Name used to look up the glyph, the same in every language. */
  brand: string
  username?: string
  url?: string
  icon?: string
  loading?: boolean
}) {
  const glyph = findBrandGlyph(brand)

  const content = (
    <>
      <span className="mg-tile">
        {glyph ? (
          <BrandIcon glyph={glyph} />
        ) : icon ? (
          <img src={resolvePublicAssetUrl(icon)} alt="" />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </span>
      <span className="mg-social__text">
        <span className="mg-social__name">{name}</span>
        {username && <span className="mg-social__user">{username}</span>}
      </span>
      {url && (
        <span className="mg-social__out">
          <Icon name="link" />
        </span>
      )}
    </>
  )

  if (!url) {
    return (
      <div aria-hidden={loading} className={cn('mg-card mg-social', loading && 'mg-placeholder')}>
        {content}
      </div>
    )
  }

  return (
    <a className="mg-card mg-social" href={url} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  )
}
