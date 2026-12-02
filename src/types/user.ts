export interface UserRecord {
  uid: string
  photographerId: string
  name: string
  email: string
  phone: string
  createdAt: string
}

export interface EmailChangeRequest {
  requestId: string
  userId: string
  currentEmail: string
  newEmail: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  processedAt?: string
  processedBy?: string
}

export interface MediaLinkJob {
  jobId: string
  userId: string
  megaFolderPath: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  totalFiles?: number
  processedFiles?: number
  createdAt: string
  completedAt?: string
  error?: string
}
