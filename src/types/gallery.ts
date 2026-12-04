export type GalleryStatus = 'processing' | 'ready' | 'failed'
export type PhotoStatus = 'pending' | 'done' | 'failed'
export type OrderStatus = 'selected' | 'paid' | 'moved' | 'delivered' | 'failed'
export type Format = 'digital' | 'print' | 'cd'

export interface Gallery {
  id: string
  photographerId: string
  clientUid: string
  megaNodeId: string
  megaFolderName: string
  status: GalleryStatus
  total: number
  done: number
  failed: number
  createdAt: string
  deliveredAt?: string
}

export interface Photo {
  id: string
  megaNodeId: string
  fileName: string
  path: string
  previewPublicId?: string
  width?: number
  height?: number
  status: PhotoStatus
}

export interface Order {
  id: string
  photographerId: string
  galleryId: string
  clientUid: string
  // the current round; earlier rounds are in deliveredPhotoIds
  photoIds: string[]
  deliveredPhotoIds?: string[]
  format: Format
  status: OrderStatus
  paidAt?: string
  paidBy?: string
  deliveryLink?: string
  createdAt: string
}
