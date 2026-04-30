import { type JSX } from 'react'
import './ScanPage.css'

function ScanPage(): JSX.Element {
  return (
    <main className="app-screen">
      <section className="screen-panel center-column">
        <div className="rfid-ring" aria-hidden="true">
          <div className="rfid-card" />
        </div>

        <h1 className="page-title">Scan RFID Card</h1>
        <p className="page-subtitle">
          Place the student card near the reader.
        </p>
      </section>
    </main>
  )
}

export default ScanPage
