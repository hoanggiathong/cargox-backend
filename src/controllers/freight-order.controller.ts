import { Response } from 'express'
import type { AuthRequest } from '../middlewares/auth.middleware'
import { FreightOrderService } from '../services/freight-order.service'

const freightOrderService = new FreightOrderService()

const getParamString = (value: string | string[] | undefined): string => {
  if (Array.isArray(value)) return value[0] || ''
  return value || ''
}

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
      const orderId = getParamString(req.params.id)
      const order = await freightOrderService.getById(orderId)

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

  async getCarrierOrders(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        })
      }

      const orders = await freightOrderService.getCarrierOrders(req.userId)

      return res.json(orders)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Lấy danh sách đơn vận chuyển thất bại',
      })
    }
  }

  async updateStatus(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        })
      }

      const orderId = getParamString(req.params.id)

      const order = await freightOrderService.updateStatus(orderId, req.userId, req.body)

      return res.json(order)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Cập nhật trạng thái thất bại',
      })
    }
  }

  async getTrackingEvents(req: AuthRequest, res: Response) {
    try {
      const orderId = getParamString(req.params.id)

      const events = await freightOrderService.getTrackingEvents(orderId)

      return res.json(events)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Lấy lịch sử trạng thái thất bại',
      })
    }
  }

  async getAllOrders(req: AuthRequest, res: Response) {
    try {
      const orders = await freightOrderService.getAllOrders()

      return res.json(orders)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Lấy tất cả đơn hàng thất bại',
      })
    }
  }

}

export const freightOrderController = new FreightOrderController()