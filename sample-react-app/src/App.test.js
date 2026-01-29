import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('App Component', () => {
  test('renders header with correct title', () => {
    render(<App />);
    expect(screen.getByText('Jenkins on Kubernetes')).toBeInTheDocument();
  });

  test('renders counter section', () => {
    render(<App />);
    expect(screen.getByText('Counter Demo')).toBeInTheDocument();
  });

  test('displays initial count of 0', () => {
    render(<App />);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 0');
  });

  test('increments count when increment button is clicked', () => {
    render(<App />);
    const incrementBtn = screen.getByTestId('increment-btn');
    
    fireEvent.click(incrementBtn);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 1');
    
    fireEvent.click(incrementBtn);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 2');
  });

  test('decrements count when decrement button is clicked', () => {
    render(<App />);
    const decrementBtn = screen.getByTestId('decrement-btn');
    
    fireEvent.click(decrementBtn);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: -1');
  });

  test('resets count to 0 when reset button is clicked', () => {
    render(<App />);
    const incrementBtn = screen.getByTestId('increment-btn');
    const resetBtn = screen.getByTestId('reset-btn');
    
    // First increment a few times
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 3');
    
    // Then reset
    fireEvent.click(resetBtn);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 0');
  });

  test('renders footer with correct text', () => {
    render(<App />);
    expect(screen.getByText(/Built with React/)).toBeInTheDocument();
  });
});
