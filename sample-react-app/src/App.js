import React, { useState } from 'react';
import './App.css';
import Calculator from './Calculator';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Jenkins on Kubernetes</h1>
        <p>Sample React Application for CI/CD Tutorial</p>
      </header>

      <main className="app-main">
        <section className="counter-section">
          <h2>Counter Demo</h2>
          <p className="count-display" data-testid="count-display">
            Count: {count}
          </p>
          <div className="button-group">
            <button
              onClick={() => setCount(count - 1)}
              data-testid="decrement-btn"
            >
              Decrement
            </button>
            <button
              onClick={() => setCount(0)}
              data-testid="reset-btn"
            >
              Reset
            </button>
            <button
              onClick={() => setCount(count + 1)}
              data-testid="increment-btn"
            >
              Increment
            </button>
          </div>
        </section>

        <Calculator />
      </main>

      <footer className="app-footer">
        <p>Built with React • Tested with Jest • Deployed with Jenkins</p>
      </footer>
    </div>
  );
}

export default App;
