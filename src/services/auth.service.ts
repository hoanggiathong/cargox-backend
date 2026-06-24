import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import { User } from '../models/user.model'
import { LoginBody, RegisterBody } from '../schemas/auth.schema'

export class AuthService {
  async register(data: RegisterBody) {
    const existingUser = await User.findOne({
      phone: data.phone,
    })

    if (existingUser) {
      throw new Error('Số điện thoại đã tồn tại')
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)

    const user = await User.create({
      ...data,
      password: hashedPassword,
    })

    const token = this.generateToken(user._id.toString())

    return {
      accessToken: token,

      user: {
        _id: user._id,
        fullName: user.fullName,
        phone: user.phone,
        role: user.role,
        status: user.status,
      },
    }
  }

  async login(data: LoginBody) {
    const user = await User.findOne({
      phone: data.phone,
    })

    if (!user) {
      throw new Error('Sai tài khoản hoặc mật khẩu')
    }

    const isMatch = await bcrypt.compare(
      data.password,
      user.password,
    )

    if (!isMatch) {
      throw new Error('Sai tài khoản hoặc mật khẩu')
    }

    const token = this.generateToken(user._id.toString())

    return {
      accessToken: token,

      user: {
        _id: user._id,
        fullName: user.fullName,
        phone: user.phone,
        role: user.role,
        status: user.status,
      },
    }
  }

  private generateToken(userId: string): string {
    return jwt.sign(
      {
        userId,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
      },
    )
  }

  async me(userId: string) {
  const user = await User.findById(userId)

  if (!user) {
    throw new Error('Không tìm thấy người dùng')
  }

  return {
    _id: user._id,
    fullName: user.fullName,
    phone: user.phone,
    email: user.email,
    role: user.role,
    status: user.status,
  }
}
}