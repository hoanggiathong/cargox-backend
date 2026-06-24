import mongoose, { Document, Schema, Types } from 'mongoose'

export type BidStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED'

export interface IBid extends Document {
  orderId: Types.ObjectId
  carrierId: Types.ObjectId
  price: number
  estimatedPickupTime?: Date
  estimatedDeliveryTime?: Date
  note?: string
  status: BidStatus
}

const bidSchema = new Schema<IBid>(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref: 'FreightOrder',
      required: true,
      index: true,
    },

    carrierId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    estimatedPickupTime: Date,
    estimatedDeliveryTime: Date,

    note: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ['PENDING', 'ACCEPTED', 'REJECTED', 'CANCELLED'],
      default: 'PENDING',
      index: true,
    },
  },
  { timestamps: true },
)

bidSchema.index({ orderId: 1, carrierId: 1 }, { unique: true })

export const Bid = mongoose.model<IBid>('Bid', bidSchema)