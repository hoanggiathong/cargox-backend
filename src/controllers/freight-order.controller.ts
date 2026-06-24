import { Response } from 'express'
import type { AuthRequest } from '../middlewares/auth.middleware'
import { FreightOrderService } from '../services/freight-order.service'

const freightOrderService = new FreightOrderService()

export class FreightOrderController {
  async create(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        })
      }

      const order = await freightOrderService.create(req.userId, req.body)

      return res.status(201).json(order)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Tạo đơn thất bại',
      })
    }
  }

  async getMyOrders(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        })
      }

      const orders = await freightOrderService.getMyOrders(req.userId)

      return res.json(orders)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Lấy danh sách đơn thất bại',
      })
    }
  }

  async getMarketplaceOrders(_req: AuthRequest, res: Response) {
    try {
      const orders = await freightOrderService.getMarketplaceOrders()

      return res.json(orders)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Lấy marketplace thất bại',
      })
    }
  }

  async getById(req: AuthRequest, res: Response) {
    try {
      const order = await freightOrderService.getById(req.params.id)

      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Không tìm thấy đơn hàng',
        })
      }

      return res.json(order)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Lấy chi tiết đơn thất bại',
      })
    }
  }
}

export const freightOrderController = new FreightOrderController()