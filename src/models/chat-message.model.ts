import mongoose, { Document, Schema, Types } from 'mongoose'

export interface IChatMessage extends Document {
  orderId: Types.ObjectId
  senderId: Types.ObjectId
  receiverId: Types.ObjectId

  message: string

  isRead: boolean
}

const chatMessageSchema = new Schema<IChatMessage>(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref: 'FreightOrder',
      required: true,
      index: true,
    },

    senderId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    receiverId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
)

export const ChatMessage = mongoose.model<IChatMessage>(
  'ChatMessage',
  chatMessageSchema,
)