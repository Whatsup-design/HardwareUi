import { env } from '../config/env.js'
import type {
  BottleDetectedRequest,
  MainBackendBottleResponse,
  MainBackendRegisterResponse,
  MainBackendScanResponse,
  RegisterCompleteRequest,
  RfidScanRequest,
} from '../types/hardware.types.js'

async function postToMainBackend<TResponse>(
  path: string,
  body: Record<string, unknown>,
): Promise<TResponse> {
  const url = new URL(path, env.mainBackendUrl)
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  const payload = (await response.json().catch(() => ({}))) as TResponse

  if (!response.ok) {
    const message =
      typeof (payload as { message?: unknown }).message === 'string'
        ? (payload as { message: string }).message
        : `Main backend request failed with status ${response.status}`

    throw new Error(message)
  }

  return payload
}

export function scanRfid(request: Required<RfidScanRequest>): Promise<MainBackendScanResponse> {
  return postToMainBackend('/api/hardware/rfid-scan', request)
}

export function addBottle(
  request: Required<BottleDetectedRequest>,
): Promise<MainBackendBottleResponse> {
  return postToMainBackend('/api/hardware/bottle-detected', request)
}

export function registerRfid(
  request: Required<RegisterCompleteRequest>,
): Promise<MainBackendRegisterResponse> {
  return postToMainBackend('/api/hardware/register-complete', request)
}
