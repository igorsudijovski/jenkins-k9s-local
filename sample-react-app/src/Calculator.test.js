import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Calculator, { add, subtract, multiply, divide } from './Calculator';

describe('Calculator Utility Functions', () => {
  describe('add', () => {
    test('adds two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    test('adds with zero', () => {
      expect(add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('subtracts two numbers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    test('subtracts to negative result', () => {
      expect(subtract(3, 5)).toBe(-2);
    });
  });

  describe('multiply', () => {
    test('multiplies two positive numbers', () => {
      expect(multiply(4, 5)).toBe(20);
    });

    test('multiplies with negative', () => {
      expect(multiply(-4, 5)).toBe(-20);
    });

    test('multiplies with zero', () => {
      expect(multiply(4, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('divides two numbers', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('handles decimal results', () => {
      expect(divide(7, 2)).toBe(3.5);
    });

    test('returns null for division by zero', () => {
      expect(divide(10, 0)).toBeNull();
    });
  });
});

describe('Calculator Component', () => {
  test('renders calculator section', () => {
    render(<Calculator />);
    expect(screen.getByText('Calculator')).toBeInTheDocument();
  });

  test('renders input fields and button', () => {
    render(<Calculator />);
    expect(screen.getByTestId('num1-input')).toBeInTheDocument();
    expect(screen.getByTestId('num2-input')).toBeInTheDocument();
    expect(screen.getByTestId('operation-select')).toBeInTheDocument();
    expect(screen.getByTestId('calculate-btn')).toBeInTheDocument();
  });

  test('calculates addition correctly', () => {
    render(<Calculator />);
    
    fireEvent.change(screen.getByTestId('num1-input'), { target: { value: '5' } });
    fireEvent.change(screen.getByTestId('num2-input'), { target: { value: '3' } });
    fireEvent.click(screen.getByTestId('calculate-btn'));
    
    expect(screen.getByTestId('result-display')).toHaveTextContent('Result: 8');
  });

  test('calculates subtraction correctly', () => {
    render(<Calculator />);
    
    fireEvent.change(screen.getByTestId('num1-input'), { target: { value: '10' } });
    fireEvent.change(screen.getByTestId('num2-input'), { target: { value: '4' } });
    fireEvent.change(screen.getByTestId('operation-select'), { target: { value: 'subtract' } });
    fireEvent.click(screen.getByTestId('calculate-btn'));
    
    expect(screen.getByTestId('result-display')).toHaveTextContent('Result: 6');
  });

  test('calculates multiplication correctly', () => {
    render(<Calculator />);
    
    fireEvent.change(screen.getByTestId('num1-input'), { target: { value: '6' } });
    fireEvent.change(screen.getByTestId('num2-input'), { target: { value: '7' } });
    fireEvent.change(screen.getByTestId('operation-select'), { target: { value: 'multiply' } });
    fireEvent.click(screen.getByTestId('calculate-btn'));
    
    expect(screen.getByTestId('result-display')).toHaveTextContent('Result: 42');
  });

  test('handles division by zero', () => {
    render(<Calculator />);
    
    fireEvent.change(screen.getByTestId('num1-input'), { target: { value: '10' } });
    fireEvent.change(screen.getByTestId('num2-input'), { target: { value: '0' } });
    fireEvent.change(screen.getByTestId('operation-select'), { target: { value: 'divide' } });
    fireEvent.click(screen.getByTestId('calculate-btn'));
    
    expect(screen.getByTestId('result-display')).toHaveTextContent('Division by zero');
  });
});
