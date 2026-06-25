import { Router } from 'express'
import { freightOrderController } from '../controllers/freight-order.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { validate } from '../middlewares/validate.middleware'
import {
  createFreightOrderSchema,
  updateOrderStatusSchema,
} from '../schemas/freight-order.schema'


const router = Router()

router.use(authMiddleware)

router.post('/', validate(createFreightOrderSchema), freightOrderController.create)

router.get('/admin/all', freightOrderController.getAllOrders)

router.get('/my', freightOrderController.getMyOrders)

router.get('/carrier/my', freightOrderController.getCarrierOrders)

router.get('/marketplace', freightOrderController.getMarketplaceOrders)

router.patch(
  '/:id/status',
  validate(updateOrderStatusSchema),
  freightOrderController.updateStatus,
)

router.get('/:id/tracking', freightOrderController.getTrackingEvents)

router.get('/:id', freightOrderController.getById)

export default router