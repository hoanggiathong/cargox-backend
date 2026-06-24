
import mongoose, { Document, Schema } from 'mongoose'

export type UserRole = 'ADMIN' | 'CUSTOMER' | 'CARRIER' | 'DRIVER'

export interface IUser extends Document {
  fullName: string
  phone: string
  email?: string
  password: string
  role: UserRole
  status: 'ACTIVE' | 'LOCKED'
}

const userSchema = new Schema<IUser>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },

    email: {
      type: String,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ['ADMIN', 'CUSTOMER', 'CARRIER', 'DRIVER'],
      default: 'CUSTOMER',
      index: true,
    },

    status: {
      type: String,
      enum: ['ACTIVE', 'LOCKED'],
      default: 'ACTIVE',
      index: true,
    },
  },
  {
    timestamps: true,
  },
)

export const User = mongoose.model<IUser>('User', userSchema)