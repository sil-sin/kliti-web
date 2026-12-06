import { initializeApp } from 'firebase-admin/app'
import { HttpsError, onCall } from 'firebase-functions/v2/https'

import { MEGA_SESSION, REGION } from './config'
import { collectFiles, isImage, listFolders } from './files'
import { toTree, withMega } from './mega'

initializeApp()

export { cleanupPreviews } from './cleanup'
export { onOrderPaid } from './delivery'
export { makePreviews, onGalleryCreated, retryPreviews } from './galleries'

export const listMegaFolders = onCall(
  { region: REGION, memory: '1GiB', timeoutSeconds: 300, secrets: [MEGA_SESSION] },
  async ({ auth }) => {
    if (auth?.token.role !== 'admin')
      throw new HttpsError('permission-denied', 'Admin only')
    return withMega(async (storage) =>
      listFolders(toTree(storage.root)).map(({ node, path }) => ({
        nodeId: node.nodeId,
        name: node.name,
        path,
        imageCount: collectFiles(node, isImage).length
      }))
    )
  }
)
