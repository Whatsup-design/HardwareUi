# Hardware UI

React + TypeScript + Vite frontend for the Smart Trashcan / RFID student token screen.

This project is built for a simple Raspberry Pi display flow. The current active screen is the RFID scan page, with register and registered-user pages prepared for later backend/device response handling.

## Setup

```bash
# Clone the repository
git clone <your-repository-url>

# Go into the project folder
cd HardwareUi

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL shown in the terminal, usually:

```bash
http://localhost:5173/
```

## Windows PowerShell

If PowerShell blocks npm with an `npm.ps1 cannot be loaded` error, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Tech Stack

- React
- TypeScript
- Vite
- CSS

## Project Structure

```text
src/
  App.tsx
  App.css
  main.tsx
  index.css
  pages/
    scan/
    register/
    registered/
    welcome/
```
