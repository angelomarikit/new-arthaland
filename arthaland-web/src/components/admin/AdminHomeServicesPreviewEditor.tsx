import { MediaUploadZone } from './MediaUploadZone'
import { mediaPublicUrl, uploadMediaWithMetadata } from '../../lib/cms/mediaUpload'
import type { PageSectionContent } from '../../config/pageContentRegistry'
import { formatSectionImageSpecHint, getSectionImageSpec } from '../../config/sectionImageSpecs'

type Item = NonNullable<PageSectionContent['serviceItems']>[number]

const specHint = formatSectionImageSpecHint(getSectionImageSpec('home', 'services-preview'))

type Props = {
  items: Item[]
  pageSectionId?: string
  onChange: (items: Item[]) => void
}

export function AdminHomeServicesPreviewEditor({ items, pageSectionId, onChange }: Props) {
  const rows = items.length >= 4 ? items : padToFour(items)

  function patch(index: number, patch: Partial<Item>) {
    const next = rows.map((row, i) => (i === index ? { ...row, ...patch } : row))
    onChange(next)
  }

  return (
    <div className="space-y-6 rounded-2xl border border-border bg-surface-soft p-4">
      <div>
        <h2 className="text-sm font-medium">Service slides (homepage dark band)</h2>
        <p className="mt-2 text-xs leading-relaxed text-title-muted">{specHint}</p>
        <p className="mt-2 text-xs text-title-muted">
          Public preview:{' '}
          <a href="/#services" target="_blank" rel="noreferrer" className="underline">
            Homepage → Services section
          </a>
        </p>
      </div>
      {rows.map((row, index) => (
        <div key={index} className="space-y-3 rounded-xl border border-border bg-surface p-4">
          <p className="text-xs font-medium text-title-muted">Slide {index + 1}</p>
          <label className="block text-xs">
            Title
            <input
              value={row.title}
              onChange={(e) => patch(index, { title: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border px-2 py-1.5 text-sm"
            />
          </label>
          <label className="block text-xs">
            Description
            <textarea
              rows={2}
              value={row.body}
              onChange={(e) => patch(index, { body: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border px-2 py-1.5 text-sm"
            />
          </label>
          <MediaUploadZone
            label="Slide image"
            accept="image"
            previewUrl={row.imageUrl}
            helperText={specHint}
            onUpload={async (file, onProgress) => {
              const media = await uploadMediaWithMetadata({
                file,
                bucket: 'arthaland-images',
                folder: 'pages/home/sections/services-preview',
                pageSectionId,
                placement: `services-preview-${index + 1}`,
                published: true,
                onProgress,
              })
              patch(index, { imageUrl: mediaPublicUrl(media) })
            }}
          />
        </div>
      ))}
    </div>
  )
}

function padToFour(items: Item[]): Item[] {
  const defaults: Item[] = [
    { title: 'Property Consultation', body: '' },
    { title: 'Development Information', body: '' },
    { title: 'Viewing Coordination', body: '' },
    { title: 'Buying Process Guidance', body: '' },
  ]
  return defaults.map((d, i) => ({ ...d, ...items[i] }))
}