import { Request, Response } from 'express'
import { AuthService } from '../services/auth.service'
import type { AuthRequest } from '../middlewares/auth.middleware'

const authService = new AuthService()

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const result = await authService.register(req.body)

      return res.status(201).json(result)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Register failed',
      })
    }
  }

  async login(req: Request, res: Response) {
    try {
      const result = await authService.login(req.body)

      return res.json(result)
    } catch (error) {
      return res.status(401).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Login failed',
      })
    }
  }

  async me(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        })
      }

      const user = await authService.me(req.userId)

      return res.json(user)
    } catch (error) {
      return res.status(401).json({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Unauthorized',
      })
    }
  }

}

export const authController = new AuthController()