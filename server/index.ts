import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import screeningsRoutes from './routes/screenings.js'
import { authMiddleware } from './middleware/auth.js'

const app = express()
const PORT = 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json({ limit: '2mb' }))

app.use('/api/auth', authRoutes)
app.use('/api/screenings', authMiddleware, screeningsRoutes)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
