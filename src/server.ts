import dotenv from 'dotenv'
import http from 'http'
import path from 'path'
import { Server } from 'socket.io'

import app from './app'
import { connectDatabase } from './config/database'
import { setSocketServer } from './sockets/socket'
import { ChatService } from './services/chat.service'

const chatService = new ChatService()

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

      socket.on('join_admin_room', () => {
        socket.join('admins')
        console.log(`Socket ${socket.id} joined admins`)
      })

      socket.on('join_chat_room', (orderId: string) => {
        socket.join(`chat:${orderId}`)
      })

      socket.on('send_chat_message', async (payload) => {
      try {
        const savedMessage = await chatService.sendMessage(
          payload.orderId,
          payload.senderId,
          payload.receiverId,
          payload.message,
        )

        const populatedMessage = await chatService.getMessageById(savedMessage._id.toString())

        io.to(`chat:${payload.orderId}`).emit(
          'new_chat_message',
          populatedMessage,
        )
      } catch (error) {
        console.error('send_chat_message error:', error)
      }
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