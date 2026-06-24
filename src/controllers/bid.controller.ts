import { Response } from 'express'
import type { AuthRequest } from '../middlewares/auth.middleware'
import { BidService } from '../services/bid.service'

const bidService = new BidService()

export class BidController {
  async createBid(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ success: false, message: 'Unauthorized' })
      }

      const orderId = Array.isArray(req.params.orderId)
        ? req.params.orderId[0]
        : req.params.orderId

      const bid = await bidService.createBid(
        orderId,
        req.userId,
        req.body,
      )

      return res.status(201).json(bid)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Báo giá thất bại',
      })
    }
  }

  async getOrderBids(req: AuthRequest, res: Response) {
    try {
      const orderId = Array.isArray(req.params.orderId)
  ? req.params.orderId[0]
  : req.params.orderId

    const bids = await bidService.getOrderBids(orderId)
      return res.json(bids)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Lấy báo giá thất bại',
      })
    }
  }

  async getMyBids(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ success: false, message: 'Unauthorized' })
      }

      const bids = await bidService.getMyBids(req.userId)
      return res.json(bids)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Lấy báo giá thất bại',
      })
    }
  }

  async acceptBid(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ success: false, message: 'Unauthorized' })
      }

      const bidId = Array.isArray(req.params.bidId)
        ? req.params.bidId[0]
        : req.params.bidId

      const result = await bidService.acceptBid(
        bidId,
        req.userId,
      )

      return res.json(result)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Chọn báo giá thất bại',
      })
    }
  }
}

export const bidController = new BidController()