import { useState } from 'react'
import './App.css'
import { IncrementButton } from './components/IncrementButton'
import { SayHello } from './components/SayHello'
import { getName } from './utils'

function App() {
  const [countObject, setCountObject] = useState<{ count: number }>({ count: 0 })
  const name = getName()

  const increment = () => setCountObject((prev) => ({
    ...prev,
    count: prev.count + 1
  }))

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          React Compiler Talk
        </h1>
        <p className="app-subtitle">
          Exploring React's optimization features
        </p>
      </header>

      <section className="counter-section">
        <div className="counter-display">
          Count: <span className="counter-number">{countObject.count}</span>
        </div>
      </section>

      <div className="components-grid">
        <div className="component-card">
          <IncrementButton onIncrement={increment} />
        </div>
        <div className="component-card">
          <SayHello name={name} />
        </div>
      </div>
    </div>
  )
}

export default App
