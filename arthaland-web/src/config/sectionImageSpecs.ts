/** Recommended upload sizes shown in admin when editing page sections. */
export type SectionImageSpec = {
  label: string
  /** e.g. "1600 × 1000 px" */
  pixels: string
  ratio: string
  notes: string
}

const defaultSpec: SectionImageSpec = {
  label: 'Section photo',
  pixels: '1600 × 1000 px (or larger)',
  ratio: '16∶10 landscape',
  notes: 'Use “Show full image (no crop)” for collages; landscape photos work best.',
}

const specs: Record<string, SectionImageSpec> = {
  'home/lifestyle-item': {
    label: 'Lifestyle banner graphic',
    pixels: '1200 × 675 px min (upload 1600 × 900 for sharp mobile)',
    ratio: '16∶9 wide landscape',
    notes:
      'Full-width banners on phones — use wide graphics with text baked in; layout “Full-width banner” in Lifestyle admin.',
  },
  'home/services-preview': {
    label: 'Services carousel (home dark band)',
    pixels: '1600 × 1000 px per slide',
    ratio: '16∶10 landscape',
    notes:
      'One image per tab (Consultation, Development info, Viewings, Buying). Wide photos display without cropping.',
  },
  'services/hero': {
    label: 'Services page hero background',
    pixels: '1920 × 1080 px (photo) or 1920 × 720 px (wide banner graphic)',
    ratio: '16∶9 photo · ~8∶3 wide if using “Show full image”',
    notes:
      'Marketing graphics (icons + title in the file): use “Show full image (no crop)” and upload 1920×720–900px wide JPG/WebP — the hero fills the screen width/height without cropping; site headline is hidden when you upload a custom hero. Plain photos: use “Fill frame (cover)”.',
  },
  'services/property-consultation': {
    label: 'Property consultation block',
    pixels: '1600 × 1000 px',
    ratio: '16∶10',
    notes: 'Appears beside text on desktop; use contain for infographics.',
  },
  'services/development-discovery': defaultSpec,
  'services/unit-selection': defaultSpec,
  'services/viewing-coordination': defaultSpec,
  'about/hero': {
    label: 'About page hero',
    pixels: '1920 × 1080 px min',
    ratio: '16∶9',
    notes: 'Background banner; keep key subject in the center third.',
  },
  'about/who-we-are': {
    label: 'Who we are photo',
    pixels: '1200 × 1500 px or 1600 × 1000 px',
    ratio: '4∶5 portrait or 16∶10 landscape',
    notes:
      'Choose “Beside text” for portraits or “Full width below text” for wide banners. Prefer contain.',
  },
  'about/architectural-vision': {
    label: 'Architectural vision background',
    pixels: '1920 × 1080 px',
    ratio: '16∶9',
    notes: 'Wide atmospheric image; text sits on a dark overlay.',
  },
}

export function getSectionImageSpec(pageSlug: string, sectionKey: string): SectionImageSpec {
  return specs[`${pageSlug}/${sectionKey}`] ?? defaultSpec
}

export function formatSectionImageSpecHint(spec: SectionImageSpec): string {
  return `Recommended: ${spec.pixels} (${spec.ratio}). ${spec.notes}`
}