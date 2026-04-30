import { type JSX } from 'react'
import RegisterPage from './pages/register/RegisterPage'
import RegisteredPage from './pages/registered/RegisteredPage'
import ScanPage from './pages/scan/ScanPage'
import './App.css'

type Screen = 'scan' | 'register' | 'registered'

function App(): JSX.Element {
  const screen: Screen = 'register'
  const goHome = (): void => {}

  const pages: Record<Screen, JSX.Element> = {
    scan: <ScanPage />,
    register: <RegisterPage onHome={goHome} />,
    registered: <RegisteredPage onHome={goHome} />,
  }

  return pages[screen]
}

export default App
