import dotenv from 'dotenv'

dotenv.config()

const port = Number(process.env.PORT ?? 4000)

if (!Number.isInteger(port) || port <= 0) {
  throw new Error('PORT must be a positive integer')
}

export const env = {
  port,
  mainBackendUrl: process.env.MAIN_BACKEND_URL ?? 'https://your-main-domain.com',
  deviceId: process.env.DEVICE_ID ?? 'TRASHCAN_001',
}
