export const contact = {
  name: 'Klidjon Gozhina',
  phone: '+355 69 866 8485',
  phoneHref: 'tel:+355698668485',
  whatsappUrl: 'https://wa.me/355698668485',
  instagram: {
    handle: '@klidfilm',
    url: 'https://www.instagram.com/klidfilm/'
  },
  facebook: {
    handle: 'fotovideogozhina',
    url: 'https://www.facebook.com/fotovideogozhina'
  }
}

export type Photo = { src: string; alt: string; width: number; height: number }

const photo = {
  windmill: {
    src: '/hero_cover.jpg',
    alt: 'Couple in white embracing beside an old windmill at golden hour',
    width: 2560,
    height: 1920
  },
  fatherDance: {
    src: '/portfolio/father-daughter-dance.jpg',
    alt: 'Bride dancing with her father under pink light and sparklers',
    width: 556,
    height: 647
  },
  firstDance: {
    src: '/portfolio/first-dance-fog.jpg',
    alt: 'First dance in low fog under warm orange light',
    width: 556,
    height: 647
  },
  cake: {
    src: '/portfolio/cake-at-night.jpg',
    alt: 'Bride blowing out candles on a tall white cake at night',
    width: 556,
    height: 647
  },
  blackWhite: {
    src: '/portfolio/couple-black-white.jpg',
    alt: 'Black and white portrait of a couple in an ornate room',
    width: 556,
    height: 646
  },
  couple: {
    src: '/portfolio/couple-evening.jpg',
    alt: 'Couple in black evening wear on a lit stairway',
    width: 385,
    height: 646
  },
  gown: {
    src: '/portfolio/evening-gown.jpg',
    alt: 'Woman in a black gown at night',
    width: 385,
    height: 401
  },
  drone: {
    src: '/portfolio/venue-drone.jpg',
    alt: 'Drone view of a wedding venue with gardens and a pool',
    width: 556,
    height: 646
  },
  veil: {
    src: '/portfolio/veil-lift.jpg',
    alt: 'Groom lifting the bride’s veil',
    width: 556,
    height: 646
  }
} satisfies Record<string, Photo>

export const heroPhoto = photo.windmill
export const introPhotos = {
  portfolio: photo.firstDance,
  contact: photo.fatherDance,
  about: photo.blackWhite
}

export type PortfolioGroup = {
  slug: 'weddings' | 'engagements' | 'events' | 'videoclips'
  photos: Photo[]
}

export const portfolio: PortfolioGroup[] = [
  {
    slug: 'weddings',
    photos: [
      photo.fatherDance,
      photo.firstDance,
      photo.cake,
      photo.veil,
      photo.couple,
      photo.gown,
      photo.drone,
      photo.blackWhite
    ]
  },
  { slug: 'engagements', photos: [] },
  { slug: 'events', photos: [] },
  { slug: 'videoclips', photos: [] }
]
