import { type JSX } from 'react'
import './welcome.css'

function Welcome(): JSX.Element {
  return (
    <div className="welcome-parent">
      <img className="welcome-logo" src="/icon.png" alt="Smart Trashcan logo" />
      <h1 className="welcome-title">Welcome To Smart Trashcan</h1>
    </div>
  )
}

export default Welcome
