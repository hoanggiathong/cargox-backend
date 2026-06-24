import mongoose, { Document, Schema, Types } from 'mongoose'
import { ORDER_STATUS } from '../constants/order.constant'

export interface ITrackingEvent extends Document {
  orderId: Types.ObjectId
  status: string
  note?: string
  location?: string
  createdBy: Types.ObjectId
}

const trackingEventSchema = new Schema<ITrackingEvent>(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref: 'FreightOrder',
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      required: true,
      index: true,
    },

    note: {
      type: String,
      trim: true,
    },

    location: {
      type: String,
      trim: true,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true },
)

export const TrackingEvent = mongoose.model<ITrackingEvent>(
  'TrackingEvent',
  trackingEventSchema,
)