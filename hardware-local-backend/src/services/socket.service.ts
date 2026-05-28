import type { Server as HttpServer } from 'node:http'
import { Server } from 'socket.io'
import type { StateChangePayload } from '../types/hardware.types.js'

let io: Server | undefined

export function initializeSocket(server: HttpServer): Server {
  io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  })

  io.on('connection', (socket) => {
    console.log(`Hardware UI connected: ${socket.id}`)

    socket.on('disconnect', (reason) => {
      console.log(`Hardware UI disconnected: ${socket.id} (${reason})`)
    })
  })

  return io
}

export function emitStateChange(payload: StateChangePayload): void {
  if (!io) {
    console.warn('Socket.IO is not initialized; state-change was not emitted')
    return
  }

  io.emit('state-change', payload)
}
