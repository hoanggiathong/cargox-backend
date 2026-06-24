import mongoose, { Document, Schema, Types } from 'mongoose'
import { ORDER_STATUS, SERVICE_TYPE } from '../constants/order.constant'

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]
export type ServiceType = (typeof SERVICE_TYPE)[keyof typeof SERVICE_TYPE]

export interface IFreightOrder extends Document {
  code: string
  customerId: Types.ObjectId

  senderName: string
  senderPhone: string
  pickupAddress: string
  pickupProvince: string

  receiverName: string
  receiverPhone: string
  deliveryAddress: string
  deliveryProvince: string

  itemName: string
  quantity: number
  weightKg: number
  volumeM3?: number
  itemValue?: number

  serviceType: ServiceType
  status: OrderStatus

  selectedBidId?: Types.ObjectId
  carrierId?: Types.ObjectId
  driverId?: Types.ObjectId

  note?: string
  images: string[]
}

const freightOrderSchema = new Schema<IFreightOrder>(
  {
    code: { type: String, required: true, unique: true, index: true },
    customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },

    senderName: { type: String, required: true, trim: true },
    senderPhone: { type: String, required: true, trim: true },
    pickupAddress: { type: String, required: true, trim: true },
    pickupProvince: { type: String, required: true, trim: true },

    receiverName: { type: String, required: true, trim: true },
    receiverPhone: { type: String, required: true, trim: true },
    deliveryAddress: { type: String, required: true, trim: true },
    deliveryProvince: { type: String, required: true, trim: true },

    itemName: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 1 },
    weightKg: { type: Number, required: true, min: 0 },
    volumeM3: { type: Number, default: 0 },
    itemValue: { type: Number, default: 0 },

    serviceType: {
      type: String,
      enum: Object.values(SERVICE_TYPE),
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.WAITING_BID,
      index: true,
    },

    selectedBidId: { type: Schema.Types.ObjectId, ref: 'Bid' },
    carrierId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    driverId: { type: Schema.Types.ObjectId, ref: 'User' },

    note: { type: String, trim: true },
    images: [{ type: String }],
  },
  { timestamps: true },
)

export const FreightOrder = mongoose.model<IFreightOrder>('FreightOrder', freightOrderSchema)