import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Detail pages fetch their markdown content on mount; the jsdom test
// environment has no fetch, so the hook is stubbed out.
jest.mock('./components/serial-content/hooks/get-post-content', () => ({
  __esModule: true,
  default: () => ({ content: '', isContentLoading: false }),
}));

test('renders the site header', () => {
  render(<App />);
  const headerElement = screen.getByRole('heading', {
    level: 1,
    name: /victor hugo batista/i,
  });
  expect(headerElement).toBeInTheDocument();
});

test('opens a project detail page from the projects list', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Projetos' }));
  fireEvent.click(
    screen.getByRole('heading', { level: 3, name: /castle of basilisk/i })
  );
  expect(
    screen.getByRole('heading', { level: 2, name: /castle of basilisk/i })
  ).toBeInTheDocument();
  expect(screen.getByText('Demo')).toBeInTheDocument();
  expect(screen.getByText('Repo')).toBeInTheDocument();
});

test('opens a blog post from the blog list', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Blog' }));
  fireEvent.click(
    screen.getByRole('heading', {
      level: 3,
      name: /construindo o castle of basilisk/i,
    })
  );
  expect(
    screen.getByRole('heading', {
      level: 2,
      name: /construindo o castle of basilisk/i,
    })
  ).toBeInTheDocument();
});
