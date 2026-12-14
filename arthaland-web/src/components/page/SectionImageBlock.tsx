import type { PageSectionContent } from '../../config/pageContentRegistry'

type SectionImageBlockProps = {
  src: string
  alt: string
  fit?: PageSectionContent['imageObjectFit']
  layout?: PageSectionContent['imageLayout']
  position?: string
  /** Taller sidebar frame on about-style sections */
  sidebarAspect?: '4/5' | '5/6' | '16/10'
  className?: string
}

export function SectionImageBlock({
  src,
  alt,
  fit = 'contain',
  layout = 'banner',
  position = 'center center',
  sidebarAspect = '16/10',
  className = '',
}: SectionImageBlockProps) {
  const isCover = fit === 'cover'

  if (layout === 'sidebar') {
    const aspect =
      sidebarAspect === '5/6'
        ? 'aspect-[5/6]'
        : sidebarAspect === '4/5'
          ? 'aspect-[4/5]'
          : 'aspect-[16/10]'

    return (
      <div
        className={`flex w-full items-center justify-center overflow-hidden border border-border bg-surface-muted/25 ${aspect} ${className}`}
      >
        <img
          src={src}
          alt={alt}
          className={
            isCover
              ? 'size-full object-cover'
              : 'max-h-full max-w-full object-contain object-center'
          }
          style={{ objectPosition: position }}
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  return (
    <div
      className={`flex w-full items-center justify-center border border-border bg-surface-muted/20 px-3 py-4 sm:px-4 sm:py-5 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className={`mx-auto block h-auto w-full max-w-full md:max-h-[min(52vh,480px)] ${
          isCover ? 'object-cover' : 'object-contain'
        } object-center`}
        style={{ objectPosition: position }}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}