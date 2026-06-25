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

export const emitToUserRoom = (
  userId: string,
  eventName: string,
  payload: unknown,
) => {
  if (!io) return

  io.to(`user:${userId}`).emit(eventName, payload)
}

export const emitToAdmins = (
  eventName: string,
  payload: unknown,
) => {
  if (!io) return

  io.to('admins').emit(eventName, payload)
}