import { useRef } from 'react'
import { gsap } from '../../animation/gsapSetup'
import { motionDuration, motionEase } from '../../animation/motionTokens'
import { useGsapScope } from '../../animation/useGsapScope'
import type { HomeLifestyleItem } from '../../domain/home/types'
import { Container } from '../ui/Container'
import { Eyebrow } from '../ui/Eyebrow'
import { ImageMaskReveal } from '../motion/ImageMaskReveal'
import { usePageSection } from '../../contexts/PageContentContext'
import type { LifestyleSectionContent } from '../../domain/home/types'
import { useHomeLifestyleItems } from '../../hooks/useHomeLifestyleItems'

function itemGridClass(layout: HomeLifestyleItem['layout']) {
  return layout === 'large' ? 'col-span-12' : 'col-span-12 md:col-span-6'
}

function LifestyleBannerImage({ item, isBanner }: { item: HomeLifestyleItem; isBanner: boolean }) {
  const heading = item.heading?.trim() || item.caption?.trim()
  const maxHDesktop = isBanner
    ? 'md:max-h-[min(72vh,680px)]'
    : 'md:max-h-[min(52vh,460px)]'

  const imgClass = `block h-auto w-full object-contain object-center ${maxHDesktop}`

  return (
    <div className="md:w-full">
      {/* Mobile: edge-to-edge graphic, no frame — entire image visible */}
      <div className="bleed-viewport bg-surface md:hidden">
        <img
          src={item.imageUrl}
          alt={heading || 'ARTHALAND lifestyle'}
          className={imgClass}
          loading="lazy"
          decoding="async"
          sizes="100vw"
        />
      </div>

      {/* Desktop: editorial frame + reveal */}
      <div className="hidden md:block">
        <ImageMaskReveal
          delay={item.animationDelay ?? 0}
          fitContent
          className="w-full border border-border bg-surface-muted/25"
        >
          <div className="flex w-full items-center justify-center px-5 py-6">
            <img
              src={item.imageUrl}
              alt={heading || 'ARTHALAND lifestyle'}
              className={imgClass}
              loading="lazy"
              decoding="async"
              sizes="(min-width: 768px) 720px"
            />
          </div>
        </ImageMaskReveal>
      </div>
    </div>
  )
}

export function LifestyleEditorialSection() {
  const copy = usePageSection('lifestyle') as LifestyleSectionContent
  const items = useHomeLifestyleItems()
  const ref = useRef<HTMLElement>(null)

  useGsapScope(
    ref,
    () => {
      gsap.from('[data-lifestyle-title]', {
        y: 36,
        opacity: 0,
        duration: motionDuration.reveal,
        ease: motionEase.editorial,
        scrollTrigger: { trigger: ref.current, start: 'top 78%' },
      })
    },
    [],
  )

  return (
    <section ref={ref} className="overflow-x-clip bg-surface py-16 md:py-32" id="lifestyle">
      <Container className="section-x">
        <Eyebrow>{copy.eyebrow ?? 'Lifestyle'}</Eyebrow>
        <h2
          data-lifestyle-title
          className="text-display-l mt-6 max-w-[14ch] text-ink"
        >
          {copy.title ?? 'Spaces shaped for calm, light, and longevity'}
        </h2>
        <p className="mt-6 max-w-xl text-title-muted whitespace-pre-line md:mt-8">
          {copy.body ??
            'Editorial glimpses from verified ARTHALAND project photography — interiors, landscapes, and residential facades.'}
        </p>

        <div className="mt-10 grid grid-cols-12 gap-8 md:mt-16 md:gap-x-8 md:gap-y-12">
          {items.map((layer) => {
            const heading = layer.heading?.trim() || layer.caption?.trim()
            const caption = layer.heading?.trim() ? layer.caption?.trim() : ''
            const isBanner = layer.layout === 'large'
            return (
              <article key={layer.id} className={itemGridClass(layer.layout)}>
                <LifestyleBannerImage item={layer} isBanner={isBanner} />
                {heading ? (
                  <h3
                    className={`mt-4 text-lg font-medium tracking-tight text-ink md:mt-5 md:text-xl ${isBanner ? 'hidden md:block' : ''}`}
                  >
                    {heading}
                  </h3>
                ) : null}
                {caption ? (
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-title-muted md:text-base">
                    {caption}
                  </p>
                ) : null}
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}