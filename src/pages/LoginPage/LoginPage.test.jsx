import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext.jsx';
import LoginPage from './LoginPage.jsx';

function renderLoginPage(initialEntries = ['/login']) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/users" element={<div>Main Users Page</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

describe('LoginPage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders phone number input with visible label and submit button', () => {
    renderLoginPage();

    const label = screen.getByLabelText(/phone number/i);
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('type', 'tel');
    expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument();
  });

  test('shows error (a) when submitting empty phone number', async () => {
    const user = userEvent.setup();
    renderLoginPage();

    const input = screen.getByLabelText(/phone number/i);
    const submitBtn = screen.getByRole('button', { name: /log in/i });

    await user.clear(input);
    await user.click(submitBtn);

    const error = screen.getByRole('alert');
    expect(error).toBeInTheDocument();
    expect(error).toHaveTextContent('Phone number is required.');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  test('shows error (b) when submitting phone number with wrong format', async () => {
    const user = userEvent.setup();
    renderLoginPage();

    const input = screen.getByLabelText(/phone number/i);
    const submitBtn = screen.getByRole('button', { name: /log in/i });

    await user.clear(input);
    await user.type(input, '0712345678');
    await user.click(submitBtn);

    const error = screen.getByRole('alert');
    expect(error).toBeInTheDocument();
    expect(error).toHaveTextContent(
      'Phone number must start with +254 followed by exactly 9 digits.'
    );
  });

  test('shows error (c) when phone format is valid but number is not authorized', async () => {
    const user = userEvent.setup();
    renderLoginPage();

    const input = screen.getByLabelText(/phone number/i);
    const submitBtn = screen.getByRole('button', { name: /log in/i });

    await user.clear(input);
    await user.type(input, '+254700000000');
    await user.click(submitBtn);

    const error = screen.getByRole('alert');
    expect(error).toBeInTheDocument();
    expect(error).toHaveTextContent(
      'Invalid phone number. Only +254712345678 is authorized.'
    );
  });

  test('saves login state in localStorage and redirects to Main page on success', async () => {
    const user = userEvent.setup();
    renderLoginPage();

    const submitBtn = screen.getByRole('button', { name: /log in/i });
    await user.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText('Main Users Page')).toBeInTheDocument();
    });

    expect(localStorage.getItem('auth_phone')).toBe('+254712345678');
  });

  test('redirects to /users if user is already authenticated', () => {
    localStorage.setItem('auth_phone', '+254712345678');
    renderLoginPage();

    expect(screen.getByText('Main Users Page')).toBeInTheDocument();
    expect(screen.queryByLabelText(/phone number/i)).not.toBeInTheDocument();
  });
});
