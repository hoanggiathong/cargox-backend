import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import authRoute from './routes/auth.route'
import freightOrderRoute from './routes/freight-order.route'
import bidRoute from './routes/bid.route'
import chatRoute from './routes/chat.route'
import dashboardRoute from './routes/dashboard.route'

const app = express()

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'CargoX API running',
  })
})
app.use('/api/auth', authRoute)
app.use('/api/orders', freightOrderRoute)
app.use('/api', bidRoute)
app.use('/api', chatRoute)
app.use('/api/dashboard', dashboardRoute)

export default app