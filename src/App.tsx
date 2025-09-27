import { useCallback, useMemo, useState } from 'react'
import './App.css'
import { IncrementButton } from './components/IncrementButton'
import { ProductList } from './components/ProductList'
import { SayHello } from './components/SayHello'
import { generateProducts, getName } from './utils'

function App() {
  const [countObject, setCountObject] = useState<{ count: number }>({ count: 0 })
  const [products] = useState(() => generateProducts(1_000_000))
  const [filter, setFilter] = useState('')
  const name = useMemo(getName, [])

  const increment = useCallback(() => setCountObject((prev) => ({
    ...prev,
    count: prev.count + 1
  })), [setCountObject])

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
          <SayHello name={name} />
        </div>
        <div className="component-card">
          <IncrementButton onIncrement={increment} />
        </div>
      </div>

      <section className="product-section">
        <div className="filter-container">
          <input
            type="text"
            placeholder="Filter products by name or category..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-input"
          />
        </div>
        <ProductList products={products} filter={filter} />
      </section>
    </div>
  )
}

export default App
