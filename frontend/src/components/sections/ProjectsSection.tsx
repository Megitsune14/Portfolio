import { useFetch } from '@/hooks/useFetch'
import { useTranslation } from '@/i18n/I18nProvider'
import { getPortfolioProjects } from '@/lib/api'
import { pickLocalized } from '@/lib/localized'
import { ProjectCard } from './PortfolioCardUi'
import { Section, SectionMessage } from './Section'

/** Usual size of each project: description length, then number of links. */
const PLACEHOLDERS = [
  [267, 1],
  [178, 2],
  [212, 0],
  [64, 2],
  [90, 1],
] as const
const PLACEHOLDER_TEXT = 'Lorem ipsum dolor sit amet '.repeat(12)
const PLACEHOLDER_STACK = 'Backend : Node.js, Hono, TypeScript\nFrontend : React, TypeScript, Vite, Tailwind'

export function ProjectsSection() {
  const { t, locale } = useTranslation()
  const { data: projects, loading, error } = useFetch(getPortfolioProjects)

  return (
    <Section id="projects" title={t('projects.title')} subtitle={t('projects.subtitle')}>
      {loading ? (
        <div className="mg-projects">
          {PLACEHOLDERS.map(([length, links], index) => (
            <ProjectCard
              key={index}
              loading
              featured={index === 0}
              title="Lorem"
              description={PLACEHOLDER_TEXT.slice(0, length)}
              techStack={links ? PLACEHOLDER_STACK : 'Backend : TypeScript, Hono\nFrontend : React'}
              links={Array.from({ length: links }, (_, i) => ({ label: 'Website', url: `#${i}` }))}
            />
          ))}
        </div>
      ) : error ? (
        <SectionMessage>{t('projects.unavailable')}</SectionMessage>
      ) : !projects?.length ? (
        <SectionMessage>{t('projects.empty')}</SectionMessage>
      ) : (
        <div className="mg-projects">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              featured={index === 0}
              title={pickLocalized(project.title, locale)}
              description={pickLocalized(project.description, locale)}
              techStack={pickLocalized(project.techStack, locale)}
              imageUrl={project.imageUrl}
              links={(project.links ?? [])
                .filter((link) => link.url?.trim())
                .map((link) => ({
                  label: pickLocalized(link.label, locale) || t('projects.linkFallback'),
                  url: link.url.trim(),
                }))}
            />
          ))}
        </div>
      )}
    </Section>
  )
}
