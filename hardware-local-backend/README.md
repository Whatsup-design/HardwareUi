# Hardware Local Backend

Local Raspberry Pi bridge for the Smart Trashcan kiosk.

## Flow

ESP32 / MicroPython sends HTTP events to this service. This service forwards hardware events to the main backend over HTTP, maps the response to kiosk UI states, then emits `state-change` events to the Vite Hardware UI over Socket.IO.

HTTP is used for hardware and API logic. Socket.IO is used only for realtime UI updates.

## Setup

```bash
npm install
copy .env.example .env
npm run dev
```

Set `.env`:

```bash
PORT=4000
MAIN_BACKEND_URL=https://your-main-domain.com
DEVICE_ID=TRASHCAN_001
```

## Health

```bash
curl http://localhost:4000/health
```

## Test Commands

RFID scan:

```bash
curl -X POST http://localhost:4000/api/hardware/rfid-scan \
-H "Content-Type: application/json" \
-d '{"rfid":"ABC123","deviceId":"TRASHCAN_001"}'
```

Bottle detected:

```bash
curl -X POST http://localhost:4000/api/hardware/bottle-detected \
-H "Content-Type: application/json" \
-d '{"deviceId":"TRASHCAN_001","bottleType":"plastic"}'
```

Register complete:

```bash
curl -X POST http://localhost:4000/api/hardware/register-complete \
-H "Content-Type: application/json" \
-d '{"rfid":"ABC123","studentId":"12345"}'
```
