import { v2 as cloudinary } from 'cloudinary'
import { defineSecret, defineString } from 'firebase-functions/params'

export const REGION = 'europe-west8'
// Cloud Tasks is not available in europe-west8
export const TASKS_REGION = 'europe-west1'

export const MEGA_SESSION = defineSecret('MEGA_SESSION')
export const SMTP_CONNECTION_URI = defineSecret('SMTP_CONNECTION_URI')
export const CLOUDINARY_API_SECRET = defineSecret('CLOUDINARY_API_SECRET')

export const DEFAULT_FROM = defineString('DEFAULT_FROM')
export const ADMIN_EMAIL = defineString('ADMIN_EMAIL')
export const CLOUDINARY_CLOUD_NAME = defineString('CLOUDINARY_CLOUD_NAME')
export const CLOUDINARY_API_KEY = defineString('CLOUDINARY_API_KEY')
export const NEXT_PUBLIC_APP_URL = defineString('NEXT_PUBLIC_APP_URL')
export const MEGA_EXPORT_URL = defineString('MEGA_EXPORT_URL')

export const configureCloudinary = () =>
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME.value(),
    api_key: CLOUDINARY_API_KEY.value(),
    api_secret: CLOUDINARY_API_SECRET.value()
  })
