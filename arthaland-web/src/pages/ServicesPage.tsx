import { SiteHeader } from '../components/layout/SiteHeader'
import { Container } from '../components/ui/Container'
import { Eyebrow } from '../components/ui/Eyebrow'
import { FadeInWhenVisible } from '../components/page/FadeInWhenVisible'
import { PageConsultCta } from '../components/page/PageConsultCta'
import { SectionImageBlock } from '../components/page/SectionImageBlock'
import { sectionImages } from '../config/sectionImages'
import { usePageContentReady, usePageSection } from '../contexts/PageContentContext'
import { isSupabaseConfigured } from '../lib/supabase/config'
import { titleToDisplayLines } from '../lib/cms/pageContentMerge'

const serviceSections = [
  {
    eyebrow: 'Consultation',
    title: 'Property consultation',
    body: 'Thoughtful guidance on ARTHALAND developments, sustainability features, and how each address may fit your lifestyle goals — grounded in verified corporate materials.',
    image: sectionImages.servicesConsultation,
    imageLeft: false,
  },
  {
    eyebrow: 'Discovery',
    title: 'Development discovery',
    body: 'Access brochures, certification summaries, and published timelines from official ARTHALAND sources so you can compare projects with clarity.',
    image: sectionImages.servicesDiscovery,
    imageLeft: true,
  },
  {
    eyebrow: 'Selection',
    title: 'Unit selection assistance',
    body: 'Support comparing published unit types and configurations where available. Availability and pricing are always confirmed with the sales team.',
    image: sectionImages.servicesUnits,
    imageLeft: false,
  },
  {
    eyebrow: 'Viewings',
    title: 'Property viewing coordination',
    body: 'Schedule show suites, model units, or site visits where offered — coordinated respectfully around your schedule.',
    image: sectionImages.servicesViewing,
    imageLeft: true,
  },
]

const processSteps = [
  { step: '01', title: 'Share your interest', body: 'Tell us which development or lifestyle priorities matter most.' },
  { step: '02', title: 'Review verified materials', body: 'We align on facts from published brochures and authorized development materials.' },
  { step: '03', title: 'Compare options', body: 'Explore unit types and timelines where published.' },
  { step: '04', title: 'Coordinate next steps', body: 'Viewings, follow-up, and orientation — subject to ARTHALAND terms and your advisors.' },
]

export function ServicesPage() {
  const cmsReady = usePageContentReady()
  const cms = isSupabaseConfigured()
  const hero = usePageSection('hero')
  const consultation = usePageSection('property-consultation')
  const discovery = usePageSection('development-discovery')
  const selection = usePageSection('unit-selection')
  const viewings = usePageSection('viewing-coordination')
  const processCopy = usePageSection('process')
  const heroLines = titleToDisplayLines(hero.title, [
    'Thoughtful Guidance,',
    'Every Step of the Way.',
  ])
  const heroSrc = hero.imageUrl ?? sectionImages.servicesHero
  const heroUsesCustomImage = Boolean(hero.imageUrl?.trim())
  /** Uploaded marketing banners must not use cover (hides edges) or the pre-CMS stock fallback. */
  const heroFit = heroUsesCustomImage ? 'contain' : (hero.imageObjectFit ?? 'cover')
  const heroWaitingForCms = cms && !cmsReady
  const heroPosition = hero.imageObjectPosition ?? 'center center'
  const heroShowsFullGraphic = heroFit === 'contain'
  /** Custom wide graphics already include headline copy — avoid duplicating defaults. */
  const heroShowsBelowCopy =
    heroShowsFullGraphic &&
    !heroUsesCustomImage &&
    Boolean(
      hero.eyebrow?.trim() ||
        hero.title?.trim() ||
        hero.subtitle?.trim() ||
        hero.body?.trim(),
    )
  const cmsByBlock = [consultation, discovery, selection, viewings]

  return (
    <>
      <SiteHeader embedded />
      <section
        className={`hero-under-header relative overflow-hidden bg-ink text-surface ${
          heroShowsFullGraphic ? 'min-h-0' : 'min-h-[58vh] md:min-h-[62vh]'
        }`}
      >
        {heroWaitingForCms ? (
          <div
            className="bg-ink pt-[var(--site-header-h)]"
            style={{ minHeight: 'calc(100svh - var(--site-header-h))' }}
            aria-busy="true"
            aria-label="Loading services hero"
          />
        ) : heroShowsFullGraphic ? (
          <div className="relative w-full bg-ink pt-[var(--site-header-h)]">
            <img
              src={heroSrc}
              alt=""
              className="block h-auto w-full max-h-[calc(100svh-var(--site-header-h))] object-contain object-center"
              style={{ objectPosition: heroPosition }}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        ) : (
          <>
            <img
              src={heroSrc}
              alt=""
              className="absolute inset-0 size-full object-cover opacity-45"
              style={{ objectPosition: heroPosition }}
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
            <Container className="section-x relative flex min-h-[58vh] flex-col justify-end pb-16 pt-32 md:min-h-[62vh] md:pb-20">
              {hero.eyebrow?.trim() ? (
                <Eyebrow dark>{hero.eyebrow}</Eyebrow>
              ) : (
                <Eyebrow dark>Services</Eyebrow>
              )}
              <h1 className="text-display-l mt-5 max-w-[14ch] animate-fade-up">
                {heroLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-surface/80 animate-fade-up animation-delay-150 whitespace-pre-line">
                {hero.subtitle ??
                  hero.body ??
                  'How the ARTHALAND sales team supports buyers exploring verified developments — from first questions through viewing coordination.'}
              </p>
            </Container>
          </>
        )}
        {heroShowsBelowCopy ? (
          <Container className="section-x border-t border-surface/10 bg-ink pb-12 pt-10 md:pb-14 md:pt-12">
            {hero.eyebrow?.trim() ? <Eyebrow dark>{hero.eyebrow}</Eyebrow> : null}
            {hero.title?.trim() ? (
              <h1 className="text-display-m mt-5 max-w-[20ch]">
                {heroLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            ) : null}
            {hero.subtitle?.trim() || hero.body?.trim() ? (
              <p className="mt-5 max-w-xl text-lg text-surface/80 whitespace-pre-line">
                {hero.subtitle ?? hero.body}
              </p>
            ) : null}
          </Container>
        ) : null}
      </section>

      {serviceSections.map((block, index) => {
        const copy = cmsByBlock[index]!
        const imageSrc = copy.imageUrl ?? block.image
        const fit = copy.imageObjectFit ?? 'contain'
        const layout = copy.imageLayout ?? 'sidebar'
        const position = copy.imageObjectPosition ?? 'center center'
        return (
        <section
          key={block.title}
          className={`py-16 md:py-24 ${block.imageLeft ? 'bg-surface-soft' : ''}`}
        >
          <Container className="section-x grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <FadeInWhenVisible
              className={`lg:col-span-5 ${block.imageLeft ? 'lg:order-2' : ''}`}
            >
              <Eyebrow>{copy.eyebrow ?? block.eyebrow}</Eyebrow>
              <h2 className="text-heading-3 mt-4">{copy.title ?? block.title}</h2>
              <p className="mt-5 max-w-md leading-relaxed text-title-muted whitespace-pre-line">
                {copy.body ?? block.body}
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible
              className={`lg:col-span-7 ${block.imageLeft ? 'lg:order-1' : ''}`}
            >
              <SectionImageBlock
                src={imageSrc}
                alt={copy.title ?? block.title}
                fit={fit}
                layout={layout}
                position={position}
              />
            </FadeInWhenVisible>
          </Container>
        </section>
      )})}

      <section className="border-y border-border py-16 md:py-24">
        <Container className="section-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <FadeInWhenVisible className="lg:col-span-5">
              <Eyebrow>{processCopy.eyebrow ?? 'Process'}</Eyebrow>
              <h2 className="text-heading-3 mt-4">
                {processCopy.title ?? 'How we work together'}
              </h2>
              <p className="mt-5 text-title-muted whitespace-pre-line">
                {processCopy.body ??
                  'Orientation on next steps — always subject to final terms from ARTHALAND and your legal and financial advisors.'}
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible className="lg:col-span-7">
              <ol className="space-y-8">
                {processSteps.map((item) => (
                  <li
                    key={item.step}
                    className="grid gap-4 border-t border-border pt-8 md:grid-cols-[72px_1fr]"
                  >
                    <span className="text-display-m text-title-muted">{item.step}</span>
                    <div>
                      <h3 className="text-xl font-medium tracking-[-0.03em]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-title-muted">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </FadeInWhenVisible>
          </div>
          <FadeInWhenVisible className="mt-14">
            <div className="aspect-[21/9] max-h-[320px] overflow-hidden">
              <img
                src={sectionImages.servicesProcess}
                alt=""
                className="size-full object-cover"
                loading="lazy"
              />
            </div>
          </FadeInWhenVisible>
        </Container>
      </section>

      <PageConsultCta
        eyebrow="Client inquiries"
        title="Comfortable, responsive follow-up"
        body="Questions submitted through this site receive dedicated attention from the sales team — without overpromising services beyond ARTHALAND’s published scope."
      />
    </>
  )
}
