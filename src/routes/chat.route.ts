import { Router } from 'express'
import { authMiddleware } from '../middlewares/auth.middleware'
import { chatController } from '../controllers/chat.controller'

const router = Router()

router.use(authMiddleware)

router.get(
  '/orders/:orderId/messages',
  chatController.getMessages,
)

export default router