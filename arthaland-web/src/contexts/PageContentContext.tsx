import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useLocation } from 'react-router-dom'
import {
  getLivePageSections,
  type PageSectionContent,
} from '../config/pageContentRegistry'
import { buildMergedSectionMap } from '../lib/cms/pageContentMerge'
import {
  liveDefaultsForSlug,
  readPageSectionsCache,
  writePageSectionsCache,
} from '../lib/cms/pageContentSessionCache'
import { fetchPublicPageSections } from '../lib/cms/pagesApi'
import { pathToPageSlug } from '../lib/cms/routePageSlug'
import { isSupabaseConfigured } from '../lib/supabase/config'
import { clampScrollToDocument, scrollToLocationHash } from '../lib/scrollReset'
import { ScrollTrigger } from '../animation/gsapSetup'

type PageContentContextValue = {
  pageSlug: string | null
  ready: boolean
  getSection: (sectionKey: string) => PageSectionContent
}

const PageContentContext = createContext<PageContentContextValue | null>(null)

function initialCmsState(pageSlug: string | null, cms: boolean) {
  if (!pageSlug) {
    return { merged: {}, loadedSlug: null as string | null, ready: true }
  }
  if (!cms) {
    return {
      merged: liveDefaultsForSlug(pageSlug),
      loadedSlug: pageSlug,
      ready: true,
    }
  }
  const cached = readPageSectionsCache(pageSlug)
  if (cached) {
    return { merged: cached, loadedSlug: pageSlug, ready: true }
  }
  return { merged: {}, loadedSlug: null, ready: false }
}

export function PageContentProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const cms = isSupabaseConfigured()
  const pageSlug = pathToPageSlug(pathname)
  type ContentState = {
    merged: Record<string, PageSectionContent>
    loadedSlug: string | null
    ready: boolean
  }
  const [state, setState] = useState<ContentState>(() => initialCmsState(pageSlug, cms))

  useEffect(() => {
    if (!pageSlug) {
      setState({ merged: {}, loadedSlug: null, ready: true })
      return
    }

    const defaults = liveDefaultsForSlug(pageSlug)

    if (!cms) {
      setState({ merged: defaults, loadedSlug: pageSlug, ready: true })
      return
    }

    const cached = readPageSectionsCache(pageSlug)
    if (cached) {
      setState({ merged: cached, loadedSlug: pageSlug, ready: true })
    } else {
      setState({ merged: {}, loadedSlug: null, ready: false })
    }

    let cancelled = false
    fetchPublicPageSections(pageSlug)
      .then((rows) => {
        if (cancelled) return
        const map = buildMergedSectionMap(pageSlug, rows)
        writePageSectionsCache(pageSlug, map)
        setState({ merged: map, loadedSlug: pageSlug, ready: true })
        requestAnimationFrame(() => {
          if (cancelled) return
          ScrollTrigger.refresh(false)
          clampScrollToDocument()
          if (typeof window !== 'undefined' && window.location.hash) {
            scrollToLocationHash(window.location.hash)
          }
        })
      })
      .catch(() => {
        if (cancelled) return
        setState({ merged: defaults, loadedSlug: pageSlug, ready: true })
      })

    return () => {
      cancelled = true
    }
  }, [pageSlug, cms])

  const getSection = useCallback(
    (sectionKey: string): PageSectionContent => {
      if (!pageSlug) return {}
      if (state.loadedSlug === pageSlug && state.merged[sectionKey]) {
        return state.merged[sectionKey]!
      }
      const live = getLivePageSections(pageSlug).find((s) => s.sectionKey === sectionKey)
      return live?.content ?? {}
    },
    [state.loadedSlug, state.merged, pageSlug],
  )

  const value = useMemo(
    () => ({ pageSlug, ready: state.ready, getSection }),
    [pageSlug, state.ready, getSection],
  )

  return (
    <PageContentContext.Provider value={value}>{children}</PageContentContext.Provider>
  )
}

export function usePageContentReady(): boolean {
  const ctx = useContext(PageContentContext)
  return ctx?.ready ?? true
}

export function usePageSection(sectionKey: string): PageSectionContent {
  const ctx = useContext(PageContentContext)
  if (!ctx) {
    const slug = pathToPageSlug(window.location.pathname)
    const live = slug
      ? getLivePageSections(slug).find((s) => s.sectionKey === sectionKey)
      : undefined
    return live?.content ?? {}
  }
  return ctx.getSection(sectionKey)
}