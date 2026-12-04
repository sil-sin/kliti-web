import { describe, expect, it } from 'vitest'

import { collectFiles, isImage, isVideo, listFolders } from '../src/files'
import type { TreeNode } from '../src/files'

describe('files', () => {
  it('detects images and videos by extension', () => {
    expect(isImage('A.JPG')).toBe(true)
    expect(isImage('a.cr2')).toBe(false)
    expect(isImage('a.heic')).toBe(false)
    expect(isVideo('film.MOV')).toBe(true)
  })

  it('collects files recursively and skips Selected', () => {
    const tree = {
      nodeId: 'r',
      name: 'Ana',
      directory: true,
      children: [
        { nodeId: '1', name: 'a.jpg', directory: false },
        {
          nodeId: 'c',
          name: 'Ceremony',
          directory: true,
          children: [{ nodeId: '2', name: 'b.png', directory: false }]
        },
        {
          nodeId: 's',
          name: 'Selected',
          directory: true,
          children: [{ nodeId: '3', name: 'c.jpg', directory: false }]
        }
      ]
    }
    expect(collectFiles(tree, isImage)).toEqual([
      { nodeId: '1', name: 'a.jpg', path: '' },
      { nodeId: '2', name: 'b.png', path: 'Ceremony' }
    ])
  })

  describe('listFolders', () => {
    const dir = (
      nodeId: string,
      name: string,
      children: TreeNode[] = []
    ): TreeNode => ({ nodeId, name, directory: true, children })
    const root = dir('r', 'root', [
      dir('w', 'Weddings', [
        dir('y', '2026', [dir('a', 'Ana')]),
        dir('s', 'Selected', [dir('x', 'Ana Selected')])
      ]),
      dir('b', 'Anabel'),
      { nodeId: 'f', name: 'ana.jpg', directory: false }
    ])

    it('lists every folder with its path, skipping Selected and files', () => {
      expect(
        listFolders(root).map(({ node, path }) => [node.nodeId, path])
      ).toEqual([
        ['w', 'Weddings'],
        ['y', 'Weddings/2026'],
        ['a', 'Weddings/2026/Ana'],
        ['b', 'Anabel']
      ])
    })
  })
})
