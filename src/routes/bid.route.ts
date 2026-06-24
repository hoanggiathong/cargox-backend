import { Router } from 'express'
import { bidController } from '../controllers/bid.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { validate } from '../middlewares/validate.middleware'
import { acceptBidSchema, createBidSchema } from '../schemas/bid.schema'

const router = Router()

router.use(authMiddleware)

router.post('/orders/:orderId/bids', validate(createBidSchema), bidController.createBid)

router.get('/orders/:orderId/bids', bidController.getOrderBids)

router.get('/bids/my', bidController.getMyBids)

router.patch('/bids/:bidId/accept', validate(acceptBidSchema), bidController.acceptBid)

export default router