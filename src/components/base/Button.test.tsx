import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Button from './Button';

describe('Button component', () => {
  it('renders button with children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('renders as a Link when "to" prop is provided', () => {
    render(
      <BrowserRouter>
        <Button to="/contact">Contact</Button>
      </BrowserRouter>
    );
    expect(screen.getByRole('link', { name: /contact/i })).toHaveAttribute('href', '/contact');
  });

  it('renders arrow icon when arrow prop is true', () => {
    render(<Button arrow>Next</Button>);
    expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument();
    const icon = document.querySelector('.ri-arrow-right-line');
    expect(icon).toBeInTheDocument();
  });
});
