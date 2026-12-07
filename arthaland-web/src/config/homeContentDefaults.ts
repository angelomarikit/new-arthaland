import type { HomeGalleryItem, HomeLifestyleItem } from '../domain/home/types'
import { sectionImages } from './sectionImages'

export const defaultHomeGalleryItems: HomeGalleryItem[] = [
  {
    id: 'g1',
    imageUrl: sectionImages.gallery.col1a,
    caption: 'Lucima · Facade',
    column: 0,
    displayOrder: 0,
    published: true,
    category: 'Facade',
    href: '/properties/lucima',
  },
  {
    id: 'g2',
    imageUrl: sectionImages.gallery.col1b,
    caption: 'Una · Laguna',
    column: 0,
    displayOrder: 1,
    published: true,
    category: 'Exterior',
    href: '/properties/una-apartments',
  },
  {
    id: 'g3',
    imageUrl: sectionImages.gallery.col2a,
    caption: 'Sondris',
    column: 1,
    displayOrder: 0,
    published: true,
    category: 'Facade',
    href: '/properties/sondris',
  },
  {
    id: 'g4',
    imageUrl: sectionImages.gallery.col2b,
    caption: 'Lucima · Aerial',
    column: 1,
    displayOrder: 1,
    published: true,
    category: 'Aerial',
    href: '/properties/lucima',
  },
  {
    id: 'g5',
    imageUrl: sectionImages.gallery.col3a,
    caption: 'Lucima · Suite',
    column: 2,
    displayOrder: 0,
    published: true,
    category: 'Interior',
    href: '/properties/lucima',
  },
  {
    id: 'g6',
    imageUrl: sectionImages.gallery.col3b,
    caption: 'Lucima · Exterior',
    column: 2,
    displayOrder: 1,
    published: true,
    category: 'Exterior',
    href: '/properties/lucima',
  },
]

export const defaultHomeLifestyleItems: HomeLifestyleItem[] = [
  {
    id: 'l1',
    imageUrl: sectionImages.lifestyleInterior,
    heading: 'Refined interiors & everyday comfort',
    caption:
      'Residences designed for calm, natural light, and durable finishes — spaces where daily life feels elevated.',
    layout: 'large',
    displayOrder: 0,
    published: true,
    animationDelay: 0,
  },
  {
    id: 'l2',
    imageUrl: sectionImages.lifestyleExterior,
    heading: 'Architecture with lasting presence',
    caption:
      'Distinct facades and thoughtful streetscapes that signal quality before you step inside.',
    layout: 'standard',
    displayOrder: 1,
    published: true,
    animationDelay: 0.12,
  },
  {
    id: 'l3',
    imageUrl: sectionImages.lifestyleWellness,
    heading: 'Wellness-led communities',
    caption:
      'Green settings, fresh air, and amenities that support healthier routines for residents and families.',
    layout: 'standard',
    displayOrder: 2,
    published: true,
    animationDelay: 0.2,
  },
]
