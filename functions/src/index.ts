import { initializeApp } from 'firebase-admin/app'
import { HttpsError, onCall } from 'firebase-functions/v2/https'

import { MEGA, REGION } from './config'
import { collectFiles, findFolders, isImage } from './files'
import { toTree, withMega } from './mega'

initializeApp()

export { cleanupPreviews } from './cleanup'
export { onOrderPaid } from './delivery'
export { makePreviews, onGalleryCreated, retryPreviews } from './galleries'

export const listMegaFolders = onCall<{ query: string }>(
  { region: REGION, memory: '1GiB', timeoutSeconds: 300, secrets: [MEGA] },
  async ({ auth, data }) => {
    if (auth?.token.role !== 'admin')
      throw new HttpsError('permission-denied', 'Admin only')
    const query = data.query?.trim().toLowerCase()
    if (!query) return []
    return withMega(async (storage) =>
      findFolders(toTree(storage.root), query, 20).map((dir) => ({
        nodeId: dir.nodeId,
        name: dir.name,
        imageCount: collectFiles(dir, isImage).length
      }))
    )
  }
)
