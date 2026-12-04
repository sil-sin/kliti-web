import { Storage, type MutableFile } from 'megajs'

import { MEGA } from './config'
import type { TreeNode } from './files'

export const withMega = async <T>(
  fn: (storage: Storage) => Promise<T>
): Promise<T> => {
  const storage = await new Storage(JSON.parse(MEGA.value())).ready
  try {
    return await fn(storage)
  } finally {
    await storage.close()
  }
}

export const toTree = (file: MutableFile): TreeNode => ({
  nodeId: file.nodeId!,
  name: file.name ?? '',
  directory: file.directory,
  children: file.children?.map(toTree)
})

export const findNode = (storage: Storage, nodeId: string): MutableFile => {
  const node = storage.files[nodeId]
  if (!node) throw new Error(`Mega node not found: ${nodeId}`)
  return node
}
