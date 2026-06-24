import mongoose from 'mongoose'
import { ORDER_STATUS } from '../constants/order.constant'
import { Bid } from '../models/bid.model'
import { FreightOrder } from '../models/freight-order.model'
import type { CreateBidBody } from '../schemas/bid.schema'

export class BidService {
  async createBid(orderId: string, carrierId: string, data: CreateBidBody) {
    const order = await FreightOrder.findById(orderId)

    if (!order) {
      throw new Error('Không tìm thấy đơn hàng')
    }

    if (order.status !== ORDER_STATUS.WAITING_BID) {
      throw new Error('Đơn hàng không còn nhận báo giá')
    }

    const existedBid = await Bid.findOne({ orderId, carrierId })

    if (existedBid) {
      throw new Error('Đối tác đã báo giá đơn này')
    }

    const bid = await Bid.create({
      orderId,
      carrierId,
      price: data.price,
      estimatedPickupTime: data.estimatedPickupTime
        ? new Date(data.estimatedPickupTime)
        : undefined,
      estimatedDeliveryTime: data.estimatedDeliveryTime
        ? new Date(data.estimatedDeliveryTime)
        : undefined,
      note: data.note,
      status: 'PENDING',
    })

    return bid
  }

  async getOrderBids(orderId: string) {
    return Bid.find({ orderId })
      .populate('carrierId', 'fullName phone role')
      .sort({ price: 1, createdAt: 1 })
      .lean()
  }

  async getMyBids(carrierId: string) {
    return Bid.find({ carrierId })
      .populate('orderId')
      .sort({ createdAt: -1 })
      .lean()
  }

  async acceptBid(bidId: string, customerId: string) {
    const session = await mongoose.startSession()

    try {
      session.startTransaction()

      const bid = await Bid.findById(bidId).session(session)

      if (!bid) {
        throw new Error('Không tìm thấy báo giá')
      }

      const order = await FreightOrder.findById(bid.orderId).session(session)

      if (!order) {
        throw new Error('Không tìm thấy đơn hàng')
      }

      if (order.customerId.toString() !== customerId) {
        throw new Error('Bạn không có quyền chọn báo giá này')
      }

      if (order.status !== ORDER_STATUS.WAITING_BID) {
        throw new Error('Đơn hàng đã chọn báo giá hoặc không còn hợp lệ')
      }

      bid.status = 'ACCEPTED'
      await bid.save({ session })

      await Bid.updateMany(
        {
          orderId: bid.orderId,
          _id: { $ne: bid._id },
        },
        {
          $set: {
            status: 'REJECTED',
          },
        },
        { session },
      )

      order.selectedBidId = bid._id
      order.carrierId = bid.carrierId
      order.status = ORDER_STATUS.BID_SELECTED
      await order.save({ session })

      await session.commitTransaction()

      return {
        bid,
        order,
      }
    } catch (error) {
      await session.abortTransaction()
      throw error
    } finally {
      session.endSession()
    }
  }
}