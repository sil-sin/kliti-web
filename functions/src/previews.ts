import sharp from 'sharp'

import { getWatermarkSVG } from './watermark'

export const chunk = <T>(items: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
    items.slice(i * size, (i + 1) * size)
  )

export const renderPreview = async (input: Buffer) => {
  const { data, info } = await sharp(input)
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: 'inside',
      withoutEnlargement: true
    })
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info
  const watermark = await getWatermarkSVG(
    width,
    height,
    Math.round(Math.max(width, height) / 16)
  )
  const buffer = await sharp(data, { raw: { width, height, channels } })
    .composite([{ input: Buffer.from(watermark) }])
    .jpeg({ quality: 75 })
    .toBuffer()
  return { buffer, width, height }
}
