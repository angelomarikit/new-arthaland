import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { sectionImages } from '../../config/sectionImages'
import { usePageSection } from '../../contexts/PageContentContext'
import { Container } from '../ui/Container'
import { Eyebrow } from '../ui/Eyebrow'

const defaultServiceCopy = [
  {
    title: 'Property Consultation',
    body: 'Development overview, unit-type guidance, and verified pricing where published for this sales channel.',
    image: sectionImages.services[0]!,
  },
  {
    title: 'Development Information',
    body: 'Sustainability credentials, amenities, and construction status sourced from official pages.',
    image: sectionImages.services[1]!,
  },
  {
    title: 'Viewing Coordination',
    body: 'Schedule show suites and site visits with the sales team supervised by Mr. Gary Lee.',
    image: sectionImages.services[2]!,
  },
  {
    title: 'Buying Process Guidance',
    body: 'Reservation steps, timelines, and escalation to corporate teams when needed.',
    image: sectionImages.services[3]!,
  },
] as const

/** Homepage services dark band — CMS: home / services-preview */
export function ServicesPinnedSection() {
  const copy = usePageSection('services-preview')
  const services = useMemo(() => {
    const fromCms = copy.serviceItems
    if (Array.isArray(fromCms) && fromCms.length > 0) {
      return fromCms.map((item, i) => ({
        title: item.title || defaultServiceCopy[i]?.title || `Service ${i + 1}`,
        body: item.body || defaultServiceCopy[i]?.body || '',
        image: item.imageUrl || defaultServiceCopy[i]?.image || sectionImages.services[0]!,
      }))
    }
    return defaultServiceCopy.map((s) => ({ ...s }))
  }, [copy.serviceItems])

  const [active, setActive] = useState(0)
  const safeActive = Math.min(active, Math.max(0, services.length - 1))
  const current = services[safeActive]!

  return (
    <section className="bg-ink text-surface" id="services">
      <Container className="section-x pt-20 md:pt-28">
        <Eyebrow dark>{copy.eyebrow ?? 'Services'}</Eyebrow>
        <h2 className="text-heading-2 mt-4 max-w-[18ch]">
          {copy.title ?? 'Sales-team guidance at every step'}
        </h2>
        <p className="mt-4 max-w-xl text-sm text-[#bababa] whitespace-pre-line">
          {copy.body ??
            'Service consultation, development information, viewing coordination, and buying guidance.'}
        </p>
      </Container>

      <div className="section-x pb-20 pt-10 md:pb-28 md:pt-16">
        <div className="mb-6 flex gap-2 md:mb-8" role="tablist" aria-label="Services">
          {services.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === safeActive}
              onClick={() => setActive(i)}
              className={`h-1 min-h-[4px] flex-1 transition-colors md:h-0.5 ${i <= safeActive ? 'bg-accent' : 'bg-border-on-dark'} ${i === safeActive ? 'ring-1 ring-accent/40' : ''}`}
              title={s.title}
            />
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="max-lg:relative max-lg:left-1/2 max-lg:w-screen max-lg:max-w-[100vw] max-lg:-translate-x-1/2 lg:order-1">
            <img
              src={current.image}
              alt={current.title}
              className="mx-auto block h-auto w-full max-w-full object-contain object-center py-2 lg:hidden"
              loading="eager"
              decoding="async"
            />
            <div className="relative hidden aspect-[16/10] w-full overflow-hidden border border-border-on-dark bg-ink-soft lg:block">
              {services.map((s, i) => (
                <img
                  key={s.title}
                  src={s.image}
                  alt={s.title}
                  className={`absolute inset-0 m-auto max-h-[92%] max-w-[96%] object-contain object-center transition-opacity duration-500 ${i === safeActive ? 'opacity-100' : 'opacity-0'}`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:order-2">
            <div className="min-h-[200px] lg:min-h-[280px]" role="tabpanel">
              <p className="text-sm text-[#bababa]">
                {String(safeActive + 1).padStart(2, '0')}
              </p>
              <h3 className="text-heading-3 mt-2">{current.title}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#bababa] md:text-base">
                {current.body}
              </p>
            </div>

            <Link
              to="/services"
              className="text-nav mt-8 inline-flex text-accent hover:underline md:mt-10"
            >
              View all services →
            </Link>

            <div className="mt-6 flex flex-wrap gap-2 lg:hidden">
              {services.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    i === safeActive
                      ? 'border-accent bg-accent/15 text-surface'
                      : 'border-border-on-dark text-[#bababa]'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}