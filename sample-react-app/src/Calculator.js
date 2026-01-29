import React, { useState } from 'react';

/**
 * Calculator component demonstrating testable React logic
 */
function Calculator() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const a = parseFloat(num1) || 0;
    const b = parseFloat(num2) || 0;
    let res;

    switch (operation) {
      case 'add':
        res = a + b;
        break;
      case 'subtract':
        res = a - b;
        break;
      case 'multiply':
        res = a * b;
        break;
      case 'divide':
        res = b !== 0 ? a / b : 'Error: Division by zero';
        break;
      default:
        res = 0;
    }

    setResult(res);
  };

  return (
    <section className="calculator-section">
      <h2>Calculator</h2>
      <div className="calculator-inputs">
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          data-testid="num1-input"
          placeholder="First number"
        />
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          data-testid="operation-select"
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          data-testid="num2-input"
          placeholder="Second number"
        />
        <button onClick={calculate} data-testid="calculate-btn">
          Calculate
        </button>
      </div>
      {result !== null && (
        <div className="calculator-result" data-testid="result-display">
          Result: {result}
        </div>
      )}
    </section>
  );
}

// Export utility functions for testing
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const multiply = (a, b) => a * b;
export const divide = (a, b) => (b !== 0 ? a / b : null);

export default Calculator;
