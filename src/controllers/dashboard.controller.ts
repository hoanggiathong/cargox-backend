import { Response } from 'express'
import type { AuthRequest } from '../middlewares/auth.middleware'
import { DashboardService } from '../services/dashboard.service'

const dashboardService = new DashboardService()

export class DashboardController {
  async getAdminStats(_req: AuthRequest, res: Response) {
    try {
      const stats = await dashboardService.getAdminStats()

      return res.json(stats)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Lấy thống kê thất bại',
      })
    }
  }
}

export const dashboardController = new DashboardController()