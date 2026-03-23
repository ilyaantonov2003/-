import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'most-partners-screening-secret-2026'

export { JWT_SECRET }

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'No token' })
    return
  }

  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET) as { userId: number; login: string }
    ;(req as any).userId = payload.userId
    ;(req as any).login = payload.login
    next()
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
}
