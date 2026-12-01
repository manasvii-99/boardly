import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider, useAuth } from '../context/AuthContext';

function AuthTestConsumer() {
  const { currentUser, isAuthenticated, signout } = useAuth();
  return (
    <div>
      <span data-testid="auth-status">{isAuthenticated ? 'authenticated' : 'guest'}</span>
      <span data-testid="user-name">{currentUser?.name || 'none'}</span>
      <button onClick={signout}>Sign Out</button>
    </div>
  );
}

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('recovers gracefully from corrupted currentUser JSON in localStorage', () => {
    localStorage.setItem('currentUser', '{invalid-json');
    localStorage.setItem('token', 'abc');

    render(
      <AuthProvider>
        <AuthTestConsumer />
      </AuthProvider>
    );

    expect(screen.getByTestId('auth-status')).toHaveTextContent('guest');
    expect(localStorage.getItem('currentUser')).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('requires both currentUser and token to be authenticated', () => {
    localStorage.setItem('currentUser', JSON.stringify({ name: 'Manasvi', type: 'student' }));

    render(
      <AuthProvider>
        <AuthTestConsumer />
      </AuthProvider>
    );

    expect(screen.getByTestId('auth-status')).toHaveTextContent('guest');
  });

  it('signout clears auth keys without wiping unrelated localStorage keys', () => {
    localStorage.setItem('currentUser', JSON.stringify({ name: 'Manasvi', type: 'student' }));
    localStorage.setItem('token', 'valid-token');
    localStorage.setItem('themePreference', 'light');

    render(
      <AuthProvider>
        <AuthTestConsumer />
      </AuthProvider>
    );

    expect(screen.getByTestId('auth-status')).toHaveTextContent('authenticated');
    fireEvent.click(screen.getByText('Sign Out'));

    expect(screen.getByTestId('auth-status')).toHaveTextContent('guest');
    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('currentUser')).toBeNull();
    expect(localStorage.getItem('themePreference')).toBe('light');
  });
});
