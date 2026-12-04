import { z } from 'zod'

// Messages are keys of the dictionary's `validation` section, translated where they are shown

// User settings/profile schema
export const userSettingsSchema = z.object({
  name: z.string().min(1, 'required').min(2, 'nameShort').max(50, 'tooLong'),
  lastName: z.string().max(50, 'tooLong').optional().or(z.literal('')),
  phone: z
    .string()
    .min(1, 'required')
    .regex(/^\+?[1-9]\d{1,14}$/, 'phone'),
  address: z.string().max(200, 'tooLong').optional().or(z.literal('')),
  instagram: z.string().max(50, 'tooLong').optional().or(z.literal('')),
  facebook: z.string().max(100, 'tooLong').optional().or(z.literal(''))
})

export type UserSettingsFormData = z.infer<typeof userSettingsSchema>

// Email change request schema
export const emailChangeSchema = z.object({
  newEmail: z.string().min(1, 'required').email('email')
})

export type EmailChangeFormData = z.infer<typeof emailChangeSchema>

// Account deletion confirmation schema
export const accountDeletionSchema = z.object({
  confirmation: z
    .string()
    .min(1, 'deleteWord')
    .refine((val) => val === 'DELETE', {
      message: 'deleteWord'
    })
})

export type AccountDeletionFormData = {
  confirmation: string
}
