import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import LoginForm from './LoginForm';

test('shows error when email is invalid', () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'not-an-email' },
  });

  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

  expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
});

test('shows password error when password is invalid', () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'abc' }, // invalid password
  });

  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

  expect(
    screen.getByText(/password must be 8\+ chars/i)
  ).toBeInTheDocument();
});

test('does not show success snackbar when validation fails', () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'bad-email' },
  });

  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'abc' },
  });

  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

  expect(screen.queryByText(/login successful/i)).not.toBeInTheDocument();
});

test('shows success snackbar when both fields are valid', () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'test@example.com' },
  });

  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'Abcdef1!' },
  });

  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

  expect(screen.getByText(/login successful/i)).toBeInTheDocument();
});