import { useState, type JSX } from 'react'

type RegisteredPageProps = {
  onHome: () => void
}

const studentStats = {
  name: 'Punnarit Songlek',
  tokens: 21,
  bottles: 11,
  weight: 6.4,
}

function RegisteredPage({ onHome }: RegisteredPageProps): JSX.Element {
  const [confirmed, setConfirmed] = useState(false)

  return (
    <main className="app-screen">
      <section className="screen-panel center-column">
        {!confirmed ? (
          <>
            <p className="identity-question">Are you</p>
            <h1 className="identity-name">{studentStats.name}?</h1>
            <p className="page-subtitle">RFID found. Please confirm before tokens are added.</p>
            <div className="button-row">
              <button className="primary-button" type="button" onClick={() => setConfirmed(true)}>
                Yes
              </button>
              <button className="danger-button" type="button" onClick={onHome}>
                No
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className="page-title">Success</h1>
            <p className="page-subtitle">Tokens added. Thank you for recycling.</p>
            <div className="stat-grid">
              <div className="stat-box">
                <span className="stat-value">{studentStats.tokens}</span>
                <span className="stat-label">Current Tokens</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">{studentStats.bottles}</span>
                <span className="stat-label">Bottles</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">{studentStats.weight}kg</span>
                <span className="stat-label">Weight</span>
              </div>
            </div>
            <button className="primary-button home-button" type="button" onClick={onHome}>
              Finish
            </button>
          </>
        )}
      </section>
    </main>
  )
}

export default RegisteredPage
