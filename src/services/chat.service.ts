import { ChatMessage } from '../models/chat-message.model'

export class ChatService {
  async sendMessage(
    orderId: string,
    senderId: string,
    receiverId: string,
    message: string,
  ) {
    return ChatMessage.create({
      orderId,
      senderId,
      receiverId,
      message,
    })
  }

  async getMessages(orderId: string) {
    return ChatMessage.find({
      orderId,
    })
      .populate('senderId', 'fullName role')
      .populate('receiverId', 'fullName role')
      .sort({ createdAt: 1 })
      .lean()
  }

  async getMessageById(id: string) {
    return ChatMessage.findById(id)
      .populate('senderId', 'fullName role')
      .populate('receiverId', 'fullName role')
      .lean()
  }
}