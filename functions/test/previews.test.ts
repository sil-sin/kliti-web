import sharp from 'sharp'
import { describe, expect, it } from 'vitest'

import { chunk, renderPreview } from '../src/previews'

describe('previews', () => {
  it('resizes to a 1600 px long edge and strips EXIF', async () => {
    const big = await sharp({
      create: { width: 4000, height: 3000, channels: 3, background: '#888' }
    })
      .jpeg()
      .withMetadata()
      .toBuffer()
    const out = await renderPreview(big)
    expect(Math.max(out.width, out.height)).toBe(1600)
    const meta = await sharp(out.buffer).metadata()
    expect(meta.format).toBe('jpeg')
    expect(meta.exif).toBeUndefined()
  })

  it('chunks items', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]])
  })
})
