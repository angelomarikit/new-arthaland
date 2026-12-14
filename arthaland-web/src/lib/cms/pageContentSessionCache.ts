import {
  getLivePageSections,
  type PageSectionContent,
} from '../../config/pageContentRegistry'

const CACHE_PREFIX = 'arthaland:page-sections:'
const CACHE_TTL_MS = 30 * 60 * 1000

type CachePayload = {
  slug: string
  map: Record<string, PageSectionContent>
  savedAt: number
}

export function readPageSectionsCache(
  slug: string,
): Record<string, PageSectionContent> | null {
  if (typeof sessionStorage === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(`${CACHE_PREFIX}${slug}`)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachePayload
    if (parsed.slug !== slug) return null
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null
    return parsed.map
  } catch {
    return null
  }
}

export function clearPageSectionsCache(slug: string): void {
  if (typeof sessionStorage === 'undefined') return
  try {
    sessionStorage.removeItem(`${CACHE_PREFIX}${slug}`)
  } catch {
    /* ignore */
  }
}

export function writePageSectionsCache(
  slug: string,
  map: Record<string, PageSectionContent>,
): void {
  if (typeof sessionStorage === 'undefined') return
  try {
    const payload: CachePayload = { slug, map, savedAt: Date.now() }
    sessionStorage.setItem(`${CACHE_PREFIX}${slug}`, JSON.stringify(payload))
  } catch {
    /* quota or private mode */
  }
}

export function liveDefaultsForSlug(
  slug: string,
): Record<string, PageSectionContent> {
  return Object.fromEntries(
    getLivePageSections(slug).map((s) => [s.sectionKey, { ...s.content }]),
  )
}