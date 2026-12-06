import { Storage, type MutableFile } from 'megajs'

import { MEGA_SESSION } from './config'
import type { TreeNode } from './files'

// Resumes the saved session (functions/scripts/mega-session.mjs). Password logins from
// Google servers get the account locked, and storage.close() would log the session out.
export const withMega = async <T>(
  fn: (storage: Storage) => Promise<T>
): Promise<T> => {
  const session = JSON.parse(MEGA_SESSION.value())
  const storage = Storage.fromJSON({
    ...session,
    options: { ...session.options, keepalive: false }
  })
  await storage.reload(true)
  return fn(storage)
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
