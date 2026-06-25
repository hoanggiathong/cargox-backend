import { Response } from 'express'
import type { AuthRequest } from '../middlewares/auth.middleware'
import { ChatService } from '../services/chat.service'

const chatService = new ChatService()

export class ChatController {
  async getMessages(req: AuthRequest, res: Response) {
    try {
      const messages = await chatService.getMessages(req.params.orderId)

      return res.json(messages)
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Lấy tin nhắn thất bại',
      })
    }
  }
}

export const chatController = new ChatController()