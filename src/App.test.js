import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the site header', () => {
  render(<App />);
  const headerElement = screen.getByRole('heading', {
    level: 1,
    name: /victor hugo batista/i,
  });
  expect(headerElement).toBeInTheDocument();
});
