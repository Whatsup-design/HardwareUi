import { useState, type FormEvent, type JSX } from 'react'
import './RegisterPage.css'

type RegisterPageProps = {
  onHome: () => void
}

type RegisterStep = 'input' | 'loading' | 'confirm' | 'success' | 'timeout'

const studentStats = {
  name: 'Punnarit Songlek',
  tokens: 16,
  bottles: 7,
  weight: 4.8,
}

function RegisterPage({ onHome }: RegisterPageProps): JSX.Element {
  const [studentId, setStudentId] = useState('')
  const [step, setStep] = useState<RegisterStep>('input')
  const [wrongCount, setWrongCount] = useState(0)

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()

    if (!studentId.trim()) {
      return
    }

    setStep('loading')
    window.setTimeout(() => setStep('confirm'), 900)
  }

  function handleNo(): void {
    const nextWrongCount = wrongCount + 1
    setWrongCount(nextWrongCount)

    if (nextWrongCount >= 3) {
      setStep('timeout')
      return
    }

    setStep('input')
    setStudentId('')
  }

  return (
    <main className="app-screen">
      <section className="screen-panel center-column">
        {step === 'input' && (
          <>
            <h1 className="page-title">Register RFID</h1>
            <p className="page-subtitle">Tap the box and enter the student ID.</p>

            <form className="student-form" onSubmit={handleSubmit}>
              <input
                autoFocus
                className="student-input"
                inputMode="numeric"
                placeholder="Student ID"
                type="text"
                value={studentId}
                onChange={(event) => setStudentId(event.target.value)}
              />
              <button className="primary-button" type="submit">
                Submit
              </button>
            </form>

            {wrongCount > 0 && (
              <p className="attempt-text">Wrong student? Attempts used: {wrongCount}/3</p>
            )}
          </>
        )}

        {step === 'loading' && (
          <>
            <div className="loading-dot" aria-hidden="true" />
            <h1 className="page-title">Checking Student</h1>
            <p className="page-subtitle">Please wait a moment.</p>
          </>
        )}

        {step === 'confirm' && (
          <>
            <p className="identity-question">Are you</p>
            <h1 className="identity-name">{studentStats.name}?</h1>
            <p className="page-subtitle">Confirm identity before adding tokens.</p>
            <div className="button-row">
              <button className="primary-button" type="button" onClick={() => setStep('success')}>
                Yes
              </button>
              <button className="danger-button" type="button" onClick={handleNo}>
                No
              </button>
            </div>
          </>
        )}

        {step === 'timeout' && (
          <>
            <h1 className="page-title">Timeout</h1>
            <p className="page-subtitle">Too many wrong attempts. Please go back home.</p>
            <button className="primary-button home-button" type="button" onClick={onHome}>
              Home
            </button>
          </>
        )}

        {step === 'success' && (
          <>
            <h1 className="page-title">Success</h1>
            <p className="page-subtitle">RFID registered and tokens added.</p>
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

export default RegisterPage
