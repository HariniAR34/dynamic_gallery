import { render, screen } from '@testing-library/react';
import App from './App';

test('renders gallery heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/dynamic image gallery/i);
  expect(headingElement).toBeInTheDocument();
});
