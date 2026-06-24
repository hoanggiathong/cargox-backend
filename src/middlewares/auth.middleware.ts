import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
  userId?: string
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      message: 'Unauthorized',
    })
    return
  }

  const token = authHeader.replace('Bearer ', '')
  const secret = process.env.JWT_SECRET

  if (!secret) {
    res.status(500).json({
      success: false,
      message: 'JWT_SECRET is missing',
    })
    return
  }

  try {
    const decoded = jwt.verify(token, secret) as { userId: string }

    req.userId = decoded.userId

    next()
  } catch {
    res.status(401).json({
      success: false,
      message: 'Token không hợp lệ',
    })
  }
}