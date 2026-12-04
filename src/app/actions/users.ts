'use server'

import { FieldValue } from 'firebase-admin/firestore'

import { adminDb } from '@/lib/firebase-admin'
import { escapeHtml, sendMail } from '@/lib/mail'
import { requireUser } from '@/lib/session'

export async function ensureUserRecord(input: {
  name?: string
  phone?: string
}) {
  const { uid, email, role } = await requireUser()
  if (role === 'admin') return { created: false }
  const name = input.name ?? ''
  const phone = input.phone ?? ''
  const ref = adminDb().doc(`users/${uid}`)

  const created = await adminDb().runTransaction(async (tx) => {
    if ((await tx.get(ref)).exists) return false
    tx.set(ref, {
      photographerId: process.env.PHOTOGRAPHER_ID,
      name,
      email,
      phone,
      createdAt: FieldValue.serverTimestamp()
    })
    return true
  })

  if (created) {
    const link = `${process.env.NEXT_PUBLIC_APP_URL}/admin/dashboard`
    const text = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nUser ID: ${uid}\n${link}`
    const html = `
      <h2>New client</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>User ID:</strong> ${escapeHtml(uid)}</p>
      <p><a href="${link}">Open dashboard</a></p>`
    try {
      await sendMail(process.env.ADMIN_EMAIL, `New client: ${name || email}`, {
        text,
        html
      })
    } catch (error) {
      console.error('Admin notification failed:', error)
    }
  }

  return { created }
}
