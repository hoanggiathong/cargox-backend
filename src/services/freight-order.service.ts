import { ORDER_STATUS } from '../constants/order.constant'
import { FreightOrder } from '../models/freight-order.model'
import type { CreateFreightOrderBody } from '../schemas/freight-order.schema'

const generateOrderCode = (): string => {
  const now = new Date()
  const y = now.getFullYear().toString().slice(-2)
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const random = Math.floor(100000 + Math.random() * 900000)

  return `CX${y}${m}${d}${random}`
}

export class FreightOrderService {
  async create(customerId: string, data: CreateFreightOrderBody) {
    const order = await FreightOrder.create({
      ...data,
      customerId,
      code: generateOrderCode(),
      status: ORDER_STATUS.WAITING_BID,
      images: data.images || [],
    })

    return order
  }

  async getMyOrders(customerId: string) {
    return FreightOrder.find({ customerId }).sort({ createdAt: -1 }).lean()
  }

  async getMarketplaceOrders() {
    return FreightOrder.find({
      status: ORDER_STATUS.WAITING_BID,
    })
      .sort({ createdAt: -1 })
      .lean()
  }

  async getById(id: string) {
    return FreightOrder.findById(id).lean()
  }
}