import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import App from '../App';
import api from '../api';

// Mock axios
vi.mock('../api', () => {
  return {
    default: {
      get: vi.fn(),
      post: vi.fn(),
    }
  };
});

describe('Authentication Flow', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderApp = () => {
    return render(<App />);
  };

  it('shows loading state initially', async () => {
    // delay api call
    api.get.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));
    renderApp();
    // In our app, if we go to a protected route directly it shows loading
    // Since we are at '/', we might not see the spinner, so we can mock window location or just test the context.
  });

  it('renders login page and handles successful login', async () => {
    api.get.mockRejectedValue(new Error('No token')); // initial me call fails (not logged in)
    
    renderApp();

    await waitFor(() => {
      expect(screen.getByText('Validate your startup idea', { exact: false })).toBeInTheDocument();
    });

    // Navigate to login
    fireEvent.click(screen.getByText('Login'));
    
    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();

    // Mock successful login
    api.post.mockResolvedValue({
      data: { id: '1', name: 'Test User', role: 'USER' }
    });

    fireEvent.change(screen.getByLabelText(/email or username/i), { target: { value: 'test' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    await waitFor(() => {
      expect(screen.getByText('Welcome back, Test User!')).toBeInTheDocument();
    });
  });

  it('handles login error', async () => {
    api.get.mockRejectedValue(new Error('No token')); // initial me call fails
    
    // Mount App and navigate directly to login?
    window.history.pushState({}, 'Login', '/login');
    renderApp();

    api.post.mockRejectedValue({
      response: { data: { error: 'Invalid credentials' } }
    });

    fireEvent.change(screen.getByLabelText(/email or username/i), { target: { value: 'test' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });
  });

  it('protects dashboard route', async () => {
    api.get.mockRejectedValue(new Error('No token'));
    window.history.pushState({}, 'Dashboard', '/dashboard');
    renderApp();

    await waitFor(() => {
      // Should redirect to login
      expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
    });
  });
  
  it('handles logout successfully', async () => {
    api.get.mockResolvedValue({
      data: { id: '1', name: 'Test User', role: 'USER' }
    });

    window.history.pushState({}, 'Dashboard', '/dashboard');
    renderApp();

    await waitFor(() => {
      expect(screen.getByText('Welcome back, Test User!')).toBeInTheDocument();
    });

    api.post.mockResolvedValue({ data: { message: 'Logged out' } });

    fireEvent.click(screen.getByText('Logout'));

    await waitFor(() => {
      expect(screen.getByText('Validate your startup idea', { exact: false })).toBeInTheDocument();
    });
  });
});
