import dotenv from 'dotenv'
import http from 'http'
import path from 'path'
import { Server } from 'socket.io'

import app from './app'
import { connectDatabase } from './config/database'
import { setSocketServer } from './sockets/socket'

dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
})

const bootstrap = async () => {
  try {
    await connectDatabase()

    const port = process.env.PORT || 3000
    const httpServer = http.createServer(app)

    const io = new Server(httpServer, {
      cors: {
        origin: ['http://localhost:8080'],
        methods: ['GET', 'POST', 'PATCH'],
      },
    })

    setSocketServer(io)

    io.on('connection', (socket) => {
      console.log('Socket connected:', socket.id)

      socket.on('join_order_room', (orderId: string) => {
        socket.join(`order:${orderId}`)
        console.log(`Socket ${socket.id} joined order:${orderId}`)
      })

      socket.on('join_user_room', (userId: string) => {
        socket.join(`user:${userId}`)
        console.log(`Socket ${socket.id} joined user:${userId}`)
      })

      socket.on('disconnect', () => {
        console.log('Socket disconnected:', socket.id)
      })
    })

    httpServer.listen(port, () => {
      console.log(`Server started at port ${port}`)
    })
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

bootstrap()