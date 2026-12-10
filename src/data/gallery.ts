export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Fleet' | 'Exterior' | 'Interior';
}

/**
 * Photos live in `public/gallery/`. File names carry the keywords
 * (vehicle type, view, Nellore) so the images also help image search.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: 'mobile-icu-night',
    src: '/gallery/force-tempo-mobile-icu-ambulance-night-nellore.jpeg',
    alt: 'Venky Ambulance Services Force Tempo mobile ICU ambulance at night in Nellore',
    caption: 'Force Tempo mobile ICU ambulance at night',
    category: 'Fleet'
  },
  {
    id: 'omni-and-tempo',
    src: '/gallery/venky-ambulance-omni-and-force-tempo-nellore.jpeg',
    alt: 'Omni ambulance and Force Tempo ambulance of Venky Ambulance Services parked in Nellore',
    caption: 'Omni and Force Tempo ambulances',
    category: 'Fleet'
  },
  {
    id: 'tempo-side',
    src: '/gallery/force-tempo-ambulance-side-view-nellore.jpeg',
    alt: 'Side view of a white Force Tempo ambulance in Nellore',
    caption: 'Force Tempo ambulance, side view',
    category: 'Exterior'
  },
  {
    id: 'tempo-rear-open',
    src: '/gallery/force-tempo-ambulance-rear-door-open-nellore.jpeg',
    alt: 'Force Tempo ambulance with the rear door open in Nellore',
    caption: 'Force Tempo ambulance with rear door open',
    category: 'Exterior'
  },
  {
    id: 'omni-three-quarter',
    src: '/gallery/omni-ambulance-front-three-quarter-nellore.jpeg',
    alt: 'Front three-quarter view of a Maruti Omni ambulance in Nellore',
    caption: 'Omni ambulance, front three-quarter view',
    category: 'Exterior'
  },
  {
    id: 'omni-checkered',
    src: '/gallery/omni-ambulance-side-view-checkered-nellore.jpeg',
    alt: 'Omni ambulance with red and yellow check pattern on the side in Nellore',
    caption: 'Omni ambulance with check pattern',
    category: 'Exterior'
  },
  {
    id: 'omni-bull-bar',
    src: '/gallery/omni-ambulance-front-bull-bar-nellore.jpeg',
    alt: 'Front view of an Omni ambulance with bull bar and red and blue beacon in Nellore',
    caption: 'Omni ambulance front, with beacon',
    category: 'Exterior'
  },
  {
    id: 'omni-front',
    src: '/gallery/omni-ambulance-front-view-nellore.jpeg',
    alt: 'Front view of a white Maruti Omni ambulance in Nellore',
    caption: 'Omni ambulance, front view',
    category: 'Exterior'
  },
  {
    id: 'omni-side',
    src: '/gallery/omni-ambulance-side-view-nellore.jpeg',
    alt: 'Side view of an Omni ambulance with the booking number printed on the door',
    caption: 'Omni ambulance, side view',
    category: 'Exterior'
  },
  {
    id: 'eeco-rear',
    src: '/gallery/ambulance-rear-view-eeco-nellore.jpeg',
    alt: 'Rear view of a white Maruti Eeco ambulance in Nellore',
    caption: 'Eeco ambulance, rear view',
    category: 'Exterior'
  },
  {
    id: 'interior-night',
    src: '/gallery/ambulance-interior-stretcher-night-nellore.jpeg',
    alt: 'Interior of a Force Tempo ambulance with stretcher rails, seen at night',
    caption: 'Force Tempo interior with stretcher rails',
    category: 'Interior'
  },
  {
    id: 'interior-rear-doors',
    src: '/gallery/ambulance-interior-rear-doors-open-nellore.jpeg',
    alt: 'Ambulance interior with both rear doors open, showing the stretcher area',
    caption: 'Interior with rear doors open',
    category: 'Interior'
  },
  {
    id: 'interior-stretcher',
    src: '/gallery/ambulance-stretcher-interior-nellore.jpeg',
    alt: 'Stretcher and seating area inside an ambulance',
    caption: 'Stretcher and seating area',
    category: 'Interior'
  },
  {
    id: 'eeco-interior',
    src: '/gallery/eeco-ambulance-interior-stretcher-nellore.jpeg',
    alt: 'Eeco ambulance interior with stretcher and side bench',
    caption: 'Eeco interior with stretcher and bench',
    category: 'Interior'
  },
  {
    id: 'omni-interior',
    src: '/gallery/omni-ambulance-interior-blue-stretcher-nellore.jpeg',
    alt: 'Omni ambulance interior with blue stretcher and bench seat',
    caption: 'Omni interior with stretcher and bench',
    category: 'Interior'
  }
];

/** The first six photos are used in the gallery strip on every page. */
export const galleryPreviewImages = galleryImages.slice(0, 6);
