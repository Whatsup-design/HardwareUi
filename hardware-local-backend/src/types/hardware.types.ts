export type HardwareState =
  | 'IDLE'
  | 'SCANNING'
  | 'FOUND'
  | 'NOT_FOUND'
  | 'REGISTER_REQUIRED'
  | 'REGISTER_SUCCESS'
  | 'WAITING_BOTTLE'
  | 'BOTTLE_DETECTED'
  | 'SUCCESS'
  | 'ERROR'

export type StateChangePayload = {
  state: HardwareState
  message: string
  data?: Record<string, unknown>
}

export type RfidScanRequest = {
  rfid?: string
  deviceId?: string
}

export type BottleDetectedRequest = {
  deviceId?: string
  bottleType?: string
}

export type RegisterCompleteRequest = {
  rfid?: string
  studentId?: string
}

export type MainBackendScanResponse = {
  ok?: boolean
  state?: HardwareState | string
  message?: string
  data?: Record<string, unknown>
}

export type MainBackendBottleResponse = {
  ok?: boolean
  message?: string
  data?: Record<string, unknown>
}

export type MainBackendRegisterResponse = {
  ok?: boolean
  message?: string
  data?: Record<string, unknown>
}
