import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  loading: false,
  error: null,

  login: (userData, token) => {
    localStorage.setItem('token', token);
    set({ user: userData, token, error: null });
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, error: null });
  },

  setUser: (userData) => {
    set({ user: userData });
  },

  setError: (error) => {
    set({ error });
  }
}));
