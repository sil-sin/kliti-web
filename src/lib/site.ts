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

export type Photo = {
  src: string
  alt: string
  width: number
  height: number
  // 10px webp, shown blurred until the photo loads
  blur: string
}

const photo = {
  windmill: {
    src: '/hero_cover.jpg',
    blur: 'data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoKAAgAA4BaJYwCdAD5j06chRAA/u+hxz6S6s2lNRJBVFtlGqXPrY2Iz0mJgiI/oV0eGGB6AAA=',
    alt: 'Couple in white embracing beside an old windmill at golden hour',
    width: 2560,
    height: 1920
  },
  fatherDance: {
    src: '/portfolio/father-daughter-dance.jpg',
    blur: 'data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAQAgCdASoKAAwAA4BaJbACdADbL+aTZNUAAP7XMFlFv9n0Pd/zdxpt0M+jSvOrsnmId3gymQ1x3tt/Ylu2YI3ZC75YxrmdIukfj+FD6tLtieAAAAA=',
    alt: 'Bride dancing with her father under pink light and sparklers',
    width: 556,
    height: 647
  },
  firstDance: {
    src: '/portfolio/first-dance-fog.jpg',
    blur: 'data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAQAgCdASoKAAwAA4BaJbACdAEXZejGVtMQAPhi8TCFRjSXFh25SwjVTzn5TOk5G7BJ/1uR9PckgMu2af/RWizDitQ9kj85zwNJQZ5Gkz+d1NwhlLf0TeL1L5gAAA==',
    alt: 'First dance in low fog under warm orange light',
    width: 556,
    height: 647
  },
  cake: {
    src: '/portfolio/cake-at-night.jpg',
    blur: 'data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAAAQAgCdASoKAAwAA4BaJYwCdAEO4/yvZ91AAPw+MDEABpnNkunE7cmRArRpK5ns24ZQQK8+1Qg1mFe1Qajfr7cYnKr95c2FPJAPaWm1umzVtAAA',
    alt: 'Bride blowing out candles on a tall white cake at night',
    width: 556,
    height: 647
  },
  blackWhite: {
    src: '/portfolio/couple-black-white.jpg',
    blur: 'data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACwAQCdASoKAAwAA4BaJaQAAlrWkLpAAP7p+hn6JyktSpeZDTtSsLMqmRAkZyebp/v0Bek6RqfBmYchAk0560LY201Ymny92NQAAA==',
    alt: 'Black and white portrait of a couple in an ornate room',
    width: 556,
    height: 646
  },
  couple: {
    src: '/portfolio/couple-evening.jpg',
    blur: 'data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAABQBACdASoKABEAPu1iqU2ppaOiMAgBMB2JQBOiP/90AAixO3BgRvqKcUaAAP6qHb+CizAd/3XeMg2j8DavwoPR5JvBSqt0S+2u195sNapBcv3gIXl0YEgbI1ubD3seNyA+N8lb4AA=',
    alt: 'Couple in black evening wear on a lit stairway',
    width: 385,
    height: 646
  },
  gown: {
    src: '/portfolio/evening-gown.jpg',
    blur: 'data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAQCdASoKAAoAA4BaJYgCdADdqYa1gAD+3jXQX7A0vvGn3digW4GFAfqVhJfZAnvsdCeflSPVaI0m5SX7DB4Fs6fYctgUU/yn5QXABWHxmYQAAAA=',
    alt: 'Woman in a black gown at night',
    width: 385,
    height: 401
  },
  drone: {
    src: '/portfolio/venue-drone.jpg',
    blur: 'data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAQAgCdASoKAAwAA4BaJZAC7AD8LXLd4QRaAP40Ooy02hLf38D4hNn3/9TXA6C2jD3QZdfid42dBLXp3FEMxj4umvRHoEEMcFhXghqHmzEVUn3IbIs+GcbkFwAAAA==',
    alt: 'Drone view of a wedding venue with gardens and a pool',
    width: 556,
    height: 646
  },
  veil: {
    src: '/portfolio/veil-lift.jpg',
    blur: 'data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoKAAwAA4BaJZACdADcPZKLXAAAzj1y4yMSvL11PCtP/cUEWArU3+EvnfCgglz33Ia3wuaPkndQoFE75bApPN6W3R23JDvnARTdBUnCLhQAAA==',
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
