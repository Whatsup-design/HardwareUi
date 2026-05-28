import http from 'node:http'
import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { hardwareRouter } from './routes/hardware.routes.js'
import { initializeSocket } from './services/socket.service.js'

const app = express()
const server = http.createServer(app)

initializeSocket(server)

app.use(cors())
app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'hardware-local-backend',
  })
})

app.use('/api/hardware', hardwareRouter)

server.listen(env.port, () => {
  console.log(`hardware-local-backend listening on http://localhost:${env.port}`)
})
