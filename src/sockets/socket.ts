import { Server } from 'socket.io'

let io: Server | null = null

export const setSocketServer = (server: Server) => {
  io = server
}

export const emitToOrderRoom = (
  orderId: string,
  eventName: string,
  payload: unknown,
) => {
  if (!io) {
    console.log('Socket server not initialized')
    return
  }

  console.log(`Emit ${eventName} to order:${orderId}`)

  io.to(`order:${orderId}`).emit(eventName, payload)
}