import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hero heading with the site owner name', () => {
  render(<App />);
  const heading = screen.getByText(/gabriel/i);
  expect(heading).toBeInTheDocument();
});
