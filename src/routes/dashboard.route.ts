import { Router } from 'express'
import { dashboardController } from '../controllers/dashboard.controller'
import { authMiddleware } from '../middlewares/auth.middleware'

const router = Router()

router.use(authMiddleware)

router.get('/admin/stats', dashboardController.getAdminStats)

export default router