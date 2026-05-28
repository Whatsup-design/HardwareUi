import { Router } from 'express'
import { addBottle, registerRfid, scanRfid } from '../services/mainBackend.service.js'
import { emitStateChange } from '../services/socket.service.js'
import type {
  BottleDetectedRequest,
  HardwareState,
  RegisterCompleteRequest,
  RfidScanRequest,
  StateChangePayload,
} from '../types/hardware.types.js'

const hardwareStates = new Set<HardwareState>([
  'IDLE',
  'SCANNING',
  'FOUND',
  'NOT_FOUND',
  'REGISTER_REQUIRED',
  'REGISTER_SUCCESS',
  'WAITING_BOTTLE',
  'BOTTLE_DETECTED',
  'SUCCESS',
  'ERROR',
])

export const hardwareRouter = Router()

function emit(payload: StateChangePayload): void {
  emitStateChange(payload)
}

function toBackendState(state: string | undefined, ok: boolean | undefined): HardwareState {
  if (state && hardwareStates.has(state as HardwareState)) {
    return state as HardwareState
  }

  return ok === false ? 'NOT_FOUND' : 'FOUND'
}

hardwareRouter.post('/rfid-scan', async (req, res) => {
  const { rfid, deviceId } = req.body as RfidScanRequest

  if (!rfid?.trim()) {
    return res.status(400).json({
      ok: false,
      state: 'ERROR',
      message: 'rfid is required',
    })
  }

  emit({ state: 'SCANNING', message: 'Checking RFID card', data: { rfid, deviceId } })

  try {
    const result = await scanRfid({
      rfid: rfid.trim(),
      deviceId: deviceId?.trim() || 'UNKNOWN_DEVICE',
    })
    const state = toBackendState(result.state, result.ok)
    const message = result.message ?? (state === 'FOUND' ? 'User found' : 'User not found')

    const data = { ...result.data, rfid: rfid.trim(), deviceId: deviceId?.trim() || 'UNKNOWN_DEVICE' }

    emit({ state, message, data })

    if (state === 'FOUND' || state === 'REGISTER_SUCCESS') {
      emit({ state: 'WAITING_BOTTLE', message: 'Waiting for bottle', data })
    }

    return res.json({ ok: true, state, message, data })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'RFID scan failed'
    emit({ state: 'ERROR', message })
    return res.status(502).json({ ok: false, state: 'ERROR', message })
  }
})

hardwareRouter.post('/bottle-detected', async (req, res) => {
  const { deviceId, bottleType } = req.body as BottleDetectedRequest

  if (!deviceId?.trim()) {
    return res.status(400).json({ ok: false, state: 'ERROR', message: 'deviceId is required' })
  }

  emit({
    state: 'BOTTLE_DETECTED',
    message: 'Bottle detected',
    data: { deviceId, bottleType },
  })

  try {
    const result = await addBottle({
      deviceId: deviceId.trim(),
      bottleType: bottleType?.trim() || 'unknown',
    })
    const state: HardwareState = result.ok === false ? 'ERROR' : 'SUCCESS'
    const message = result.message ?? (state === 'SUCCESS' ? 'Points added' : 'Bottle failed')

    emit({ state, message, data: result.data })
    return res.json({ ok: state === 'SUCCESS', state, message, data: result.data })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Bottle request failed'
    emit({ state: 'ERROR', message })
    return res.status(502).json({ ok: false, state: 'ERROR', message })
  }
})

hardwareRouter.post('/register-complete', async (req, res) => {
  const { rfid, studentId } = req.body as RegisterCompleteRequest

  if (!rfid?.trim() || !studentId?.trim()) {
    return res.status(400).json({
      ok: false,
      state: 'ERROR',
      message: 'rfid and studentId are required',
    })
  }

  try {
    const result = await registerRfid({ rfid: rfid.trim(), studentId: studentId.trim() })

    if (result.ok === false) {
      const message = result.message ?? 'Registration failed'
      emit({ state: 'ERROR', message, data: result.data })
      return res.status(502).json({ ok: false, state: 'ERROR', message, data: result.data })
    }

    const message = result.message ?? 'RFID registered'
    emit({ state: 'REGISTER_SUCCESS', message, data: result.data })
    emit({ state: 'WAITING_BOTTLE', message: 'Waiting for bottle', data: result.data })

    return res.json({ ok: true, state: 'REGISTER_SUCCESS', message, data: result.data })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Registration request failed'
    emit({ state: 'ERROR', message })
    return res.status(502).json({ ok: false, state: 'ERROR', message })
  }
})
