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
  /** Desktop caps height; mobile shows full graphic height (no crop). */
  const maxHDesktop = isBanner
    ? 'md:max-h-[min(58vh,520px)]'
    : 'md:max-h-[min(44vh,400px)]'

  return (
    <div
      className="w-full max-md:relative max-md:left-1/2 max-md:w-screen max-md:max-w-[100vw] max-md:-translate-x-1/2"
    >
      <ImageMaskReveal
        delay={item.animationDelay ?? 0}
        fitContent
        className="w-full border border-border bg-surface-muted/25 max-md:border-x-0"
      >
        <div className="flex w-full items-center justify-center px-2 py-3 sm:px-5 sm:py-6">
          <img
            src={item.imageUrl}
            alt={heading || 'ARTHALAND lifestyle'}
            className={`mx-auto block h-auto w-full max-w-full object-contain object-center ${maxHDesktop}`}
            loading="lazy"
            decoding="async"
          />
        </div>
      </ImageMaskReveal>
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
    <section ref={ref} className="bg-surface py-24 md:py-32" id="lifestyle">
      <Container className="section-x">
        <Eyebrow>{copy.eyebrow ?? 'Lifestyle'}</Eyebrow>
        <h2
          data-lifestyle-title
          className="text-display-l mt-6 max-w-[14ch] text-ink"
        >
          {copy.title ?? 'Spaces shaped for calm, light, and longevity'}
        </h2>
        <p className="mt-8 max-w-xl text-title-muted whitespace-pre-line">
          {copy.body ??
            'Editorial glimpses from verified ARTHALAND project photography — interiors, landscapes, and residential facades.'}
        </p>

        <div className="mt-16 grid grid-cols-12 gap-10 md:gap-x-8 md:gap-y-12">
          {items.map((layer) => {
            const heading = layer.heading?.trim() || layer.caption?.trim()
            const caption = layer.heading?.trim() ? layer.caption?.trim() : ''
            const isBanner = layer.layout === 'large'

            return (
              <article key={layer.id} className={itemGridClass(layer.layout)}>
                <LifestyleBannerImage item={layer} isBanner={isBanner} />
                {heading ? (
                  <h3 className="mt-4 text-lg font-medium tracking-tight text-ink md:mt-5 md:text-xl">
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