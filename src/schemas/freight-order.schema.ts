import { z } from 'zod'

export const createFreightOrderSchema = z.object({
  body: z.object({
    senderName: z.string().min(1, 'Vui lòng nhập tên người gửi'),
    senderPhone: z.string().min(8, 'SĐT người gửi không hợp lệ'),
    pickupAddress: z.string().min(1, 'Vui lòng nhập điểm lấy hàng'),
    pickupProvince: z.string().min(1, 'Vui lòng nhập tỉnh/thành điểm lấy'),

    receiverName: z.string().min(1, 'Vui lòng nhập tên người nhận'),
    receiverPhone: z.string().min(8, 'SĐT người nhận không hợp lệ'),
    deliveryAddress: z.string().min(1, 'Vui lòng nhập điểm giao hàng'),
    deliveryProvince: z.string().min(1, 'Vui lòng nhập tỉnh/thành điểm giao'),

    itemName: z.string().min(1, 'Vui lòng nhập tên hàng'),
    quantity: z.number().min(1, 'Số kiện phải lớn hơn 0'),
    weightKg: z.number().min(0, 'Trọng lượng không hợp lệ'),
    volumeM3: z.number().min(0).optional(),
    itemValue: z.number().min(0).optional(),

    serviceType: z.enum(['LESS_THAN_TRUCKLOAD', 'FULL_TRUCKLOAD']),
    note: z.string().optional(),
    images: z.array(z.string()).optional(),
  }),
})

export const updateOrderStatusSchema = z.object({
  params: z.object({
    id: z.string().min(1),
  }),

  body: z.object({
    status: z.enum([
      'WAITING_PICKUP',
      'PICKED_UP',
      'IN_TRANSIT',
      'ARRIVED_DESTINATION',
      'OUT_FOR_DELIVERY',
      'DELIVERED',
      'CANCELLED',
    ]),
    note: z.string().optional(),
    location: z.string().optional(),
  }),
})


export type UpdateOrderStatusBody =
  z.infer<typeof updateOrderStatusSchema>['body']

export type CreateFreightOrderBody = z.infer<typeof createFreightOrderSchema>['body']