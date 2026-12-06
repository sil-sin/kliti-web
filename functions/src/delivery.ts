import { FieldValue, getFirestore } from 'firebase-admin/firestore'
import { onDocumentUpdated } from 'firebase-functions/v2/firestore'
import type { MutableFile } from 'megajs'

import {
  ADMIN_EMAIL,
  MEGA_SESSION,
  MEGA_EXPORT_URL,
  NEXT_PUBLIC_APP_URL,
  REGION,
  SMTP_CONNECTION_URI
} from './config'
import { collectFiles, isImage, isVideo, type TreeNode } from './files'
import { notify } from './galleries'
import { findNode, toTree, withMega } from './mega'

const SELECTED = 'Selected'

export const planMoves = (clientTree: TreeNode, chosenNodeIds: string[]) => {
  const chosen = new Set(chosenNodeIds)
  const toMove = collectFiles(
    clientTree,
    (name) => isImage(name) || isVideo(name)
  )
    .filter(({ nodeId, name }) => isVideo(name) || chosen.has(nodeId))
    .map(({ nodeId }) => nodeId)
  const selected = clientTree.children?.find(
    (child) => child.directory && child.name === SELECTED
  )
  return { selectedFolderId: selected?.nodeId ?? null, toMove }
}

const ifPaid = (
  oid: string,
  update: (tx: FirebaseFirestore.Transaction) => void
) => {
  const db = getFirestore()
  const orderRef = db.doc(`orders/${oid}`)
  return db.runTransaction(async (tx) => {
    if ((await tx.get(orderRef)).get('status') !== 'paid') return false
    update(tx)
    return true
  })
}

export const finishDelivery = (oid: string, deliveryLink: string) =>
  ifPaid(oid, (tx) => {
    const db = getFirestore()
    tx.update(db.doc(`orders/${oid}`), { status: 'delivered', deliveryLink })
    tx.update(db.doc(`galleries/${oid}`), {
      deliveredAt: FieldValue.serverTimestamp()
    })
  })

export const failDelivery = (oid: string) =>
  ifPaid(oid, (tx) =>
    tx.update(getFirestore().doc(`orders/${oid}`), { status: 'failed' })
  )

const megaPath = (node: MutableFile) => {
  const names: string[] = []
  for (
    let current: MutableFile | undefined = node;
    current?.parent;
    current = current.parent
  )
    names.unshift(current.name ?? '')
  return `/${names.join('/')}`
}

// megajs can't make folder links (Mega answers EAGAIN) and its moves into a shared folder lack the share key,
// so the mega-export Cloud Run service does all writes with MEGAcmd
const deliverInMega = async (target: string, files: string[]) => {
  const url = MEGA_EXPORT_URL.value()
  const token = await fetch(
    `http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/identity?audience=${url}`,
    { headers: { 'Metadata-Flavor': 'Google' } }
  ).then((res) => res.text())
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json'
    },
    body: JSON.stringify({ target, files })
  })
  const body = (await res.json().catch(() => ({}))) as {
    link?: string
    error?: string
  }
  if (!res.ok || !body.link)
    throw new Error(body.error ?? `mega-export returned ${res.status}`)
  return body.link
}

const planDelivery = async (gid: string, photoIds: string[]) => {
  const db = getFirestore()
  const gallery = (await db.doc(`galleries/${gid}`).get()).data()!
  const photoRefs = photoIds.map((id) =>
    db.doc(`galleries/${gid}/photos/${id}`)
  )
  const chosen = (photoRefs.length ? await db.getAll(...photoRefs) : [])
    .filter((photo) => photo.exists)
    .map((photo) => photo.get('megaNodeId'))
  return withMega(async (storage) => {
    const clientFolder = findNode(storage, gallery.megaNodeId)
    const { toMove } = planMoves(toTree(clientFolder), chosen)
    return {
      target: `${megaPath(clientFolder)}/${SELECTED}`,
      files: toMove.map((nodeId) => megaPath(findNode(storage, nodeId)))
    }
  })
}

export const onOrderPaid = onDocumentUpdated(
  {
    document: 'orders/{oid}',
    region: REGION,
    secrets: [MEGA_SESSION, SMTP_CONNECTION_URI],
    timeoutSeconds: 540,
    memory: '512MiB'
  },
  async (event) => {
    const { oid } = event.params
    const before = event.data?.before.data()
    const order = event.data?.after.data()
    if (before?.status === 'paid' || order?.status !== 'paid') return
    try {
      if (
        (await getFirestore().doc(`orders/${oid}`).get()).get('status') !==
        'paid'
      )
        return
      const { target, files } = await planDelivery(
        order.galleryId,
        order.photoIds
      )
      const link = await deliverInMega(target, files)
      if (!(await finishDelivery(oid, link))) return
      const client = await getFirestore().doc(`users/${order.clientUid}`).get()
      await notify(
        client.get('email'),
        'Your photos are ready to download',
        `Your photos are ready. Download them here: ${link}\n\nMega lets you download everything as a zip.\n\nYou can also find the link at ${NEXT_PUBLIC_APP_URL.value()}/gallery`
      )
    } catch (error) {
      console.error(`Delivery failed for order ${oid}:`, error)
      if (await failDelivery(oid)) {
        await notify(
          ADMIN_EMAIL.value(),
          `Delivery failed: order ${oid}`,
          `Order ${oid} could not be delivered: ${error}`
        )
      }
    }
  }
)
