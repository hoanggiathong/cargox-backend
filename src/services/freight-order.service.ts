import { ORDER_STATUS } from '../constants/order.constant'
import { FreightOrder } from '../models/freight-order.model'
import type {
  CreateFreightOrderBody,
  UpdateOrderStatusBody,
} from '../schemas/freight-order.schema'
import { TrackingEvent } from '../models/tracking-event.model'
import {
  emitToAdmins,
  emitToOrderRoom,
  emitToUserRoom,
} from '../sockets/socket'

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

  async getCarrierOrders(carrierId: string) {
  return FreightOrder.find({
    carrierId,
  })
    .sort({ createdAt: -1 })
    .lean()
}

async updateStatus(
  orderId: string,
  carrierId: string,
  data: UpdateOrderStatusBody,
) {
  const order = await FreightOrder.findById(orderId)

  if (!order) {
    throw new Error('Không tìm thấy đơn hàng')
  }

  if (!order.carrierId || order.carrierId.toString() !== carrierId) {
    throw new Error('Bạn không có quyền cập nhật đơn này')
  }

  if (order.status === ORDER_STATUS.DELIVERED) {
    throw new Error('Đơn hàng đã hoàn thành')
  }

  if (order.status === ORDER_STATUS.CANCELLED) {
    throw new Error('Đơn hàng đã hủy')
  }

  order.status = data.status
  await order.save()

  const trackingEvent = await TrackingEvent.create({
    orderId: order._id,
    status: data.status,
    note: data.note,
    location: data.location,
    createdBy: carrierId,
  })

  emitToOrderRoom(order._id.toString(), 'order_status_updated', {
    order,
    trackingEvent,
  })

  emitToUserRoom(order.customerId.toString(), 'notification', {
    type: 'ORDER_STATUS_UPDATED',
    title: 'Đơn hàng vừa được cập nhật',
    message: `Đơn ${order.code} chuyển sang trạng thái ${data.status}`,
    orderId: order._id.toString(),
    status: data.status,
  })

  emitToAdmins('order_status_updated_admin', {
    order,
    trackingEvent,
  })

  return order
}

async getTrackingEvents(orderId: string) {
  return TrackingEvent.find({ orderId })
    .populate('createdBy', 'fullName phone role')
    .sort({ createdAt: 1 })
    .lean()
}

async getAllOrders() {
  return FreightOrder.find()
    .populate('customerId', 'fullName phone role')
    .populate('carrierId', 'fullName phone role')
    .sort({ createdAt: -1 })
    .lean()
}

}