import { Router } from 'express'
import { freightOrderController } from '../controllers/freight-order.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { validate } from '../middlewares/validate.middleware'
import { createFreightOrderSchema } from '../schemas/freight-order.schema'

const router = Router()

router.use(authMiddleware)

router.post('/', validate(createFreightOrderSchema), freightOrderController.create)

router.get('/my', freightOrderController.getMyOrders)

router.get('/marketplace', freightOrderController.getMarketplaceOrders)

router.get('/:id', freightOrderController.getById)

export default router