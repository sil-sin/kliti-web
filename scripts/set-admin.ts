import { FieldValue } from 'firebase-admin/firestore'

import { adminAuth, adminDb } from '../src/lib/firebase-admin'

async function main() {
  const photographerId = process.env.PHOTOGRAPHER_ID
  const email = process.argv[2]
  if (!photographerId || !email) {
    console.error(
      'Usage: PHOTOGRAPHER_ID=<id> tsx scripts/set-admin.ts <email>'
    )
    process.exit(1)
  }

  const user = await adminAuth().getUserByEmail(email)
  await adminAuth().setCustomUserClaims(user.uid, {
    role: 'admin',
    photographerId
  })

  const ref = adminDb().doc(`photographers/${photographerId}`)
  await adminDb().runTransaction(async (tx) => {
    const snap = await tx.get(ref)
    tx.set(
      ref,
      {
        name: user.displayName ?? email,
        email,
        ...(snap.exists ? {} : { createdAt: FieldValue.serverTimestamp() })
      },
      { merge: true }
    )
  })

  console.log(
    `admin set: ${email} (${user.uid}) -> photographers/${photographerId}`
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
