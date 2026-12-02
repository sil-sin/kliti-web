'use server'

import { adminAuth, adminDb } from '@/lib/firebase-admin'
import { escapeHtml, sendMail } from '@/lib/mail'
import { requireUser } from '@/lib/session'

interface UserProfileData {
  name: string
  lastName?: string
  phone: string
  address?: string
  instagram?: string
  facebook?: string
}

export async function updateUserProfile(data: UserProfileData) {
  const { uid } = await requireUser()
  try {
    await adminDb()
      .doc(`users/${uid}`)
      .update({
        name: data.name,
        lastName: data.lastName || '',
        displayName: `${data.name} ${data.lastName || ''}`.trim(),
        phone: data.phone,
        address: data.address || '',
        instagram: data.instagram || '',
        facebook: data.facebook || '',
        updatedAt: new Date().toISOString()
      })

    return { success: true }
  } catch (error) {
    console.error('Error updating user profile:', error)
    throw new Error('Failed to update profile')
  }
}

export async function requestEmailChange(newEmail: string) {
  const { uid, email: currentEmail } = await requireUser()
  try {
    await adminDb().collection('email-change-requests').add({
      userId: uid,
      currentEmail,
      newEmail,
      status: 'pending',
      createdAt: new Date().toISOString()
    })

    await sendMail(
      process.env.ADMIN_EMAIL,
      `Email Change Request from ${currentEmail}`,
      {
        text: `User ID: ${uid}\nCurrent Email: ${currentEmail}\nRequested New Email: ${newEmail}\nDate: ${new Date().toLocaleString()}\n\nPlease review and approve/reject this request in the admin dashboard.`,
        html: `
          <h2>Email Change Request</h2>
          <p><strong>User ID:</strong> ${escapeHtml(uid)}</p>
          <p><strong>Current Email:</strong> ${escapeHtml(currentEmail)}</p>
          <p><strong>Requested New Email:</strong> ${escapeHtml(newEmail)}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
          <br>
          <p>Please review and approve/reject this request in the admin dashboard.</p>
        `
      }
    )

    return { success: true }
  } catch (error) {
    console.error('Error requesting email change:', error)
    throw new Error('Failed to request email change')
  }
}

export async function deleteUserAccount() {
  const { uid } = await requireUser()
  try {
    await adminDb().doc(`users/${uid}`).delete()
    await adminAuth().deleteUser(uid)

    try {
      await sendMail(process.env.ADMIN_EMAIL, `User Account Deleted: ${uid}`, {
        text: `User ID: ${uid}\nDate: ${new Date().toLocaleString()}\nThis user has deleted their account. Please remove associated media from storage.`,
        html: `
            <h2>User Account Deleted</h2>
            <p><strong>User ID:</strong> ${uid}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
            <p>This user has deleted their account. Please remove associated media from storage.</p>
          `
      })
    } catch (error) {
      console.error('Admin notification failed:', error)
    }

    return { success: true }
  } catch (error) {
    console.error('Error deleting user account:', error)
    throw new Error('Failed to delete account')
  }
}
