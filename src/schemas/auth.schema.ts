import { z } from 'zod'

export const registerSchema = z.object({
  body: z.object({
    fullName: z.string().min(1),

    phone: z.string().min(8),

    password: z.string().min(6),

    role: z
      .enum(['ADMIN', 'CUSTOMER', 'CARRIER', 'DRIVER'])
      .optional(),
  }),
})

export const loginSchema = z.object({
  body: z.object({
    phone: z.string().min(1),

    password: z.string().min(1),
  }),
})

export type RegisterBody = z.infer<typeof registerSchema>['body']
export type LoginBody = z.infer<typeof loginSchema>['body']