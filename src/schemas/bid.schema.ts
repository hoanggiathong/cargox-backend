import { z } from 'zod'

export const createBidSchema = z.object({
  body: z.object({
    price: z.number().min(1, 'Giá báo phải lớn hơn 0'),
    estimatedPickupTime: z.string().optional(),
    estimatedDeliveryTime: z.string().optional(),
    note: z.string().optional(),
  }),

  params: z.object({
    orderId: z.string().min(1),
  }),
})

export const acceptBidSchema = z.object({
  params: z.object({
    bidId: z.string().min(1),
  }),
})

export type CreateBidBody = z.infer<typeof createBidSchema>['body']