// src/features/auth/authSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'; 

type User = { id: number; email: string; name: string };
type AuthState = { token: string | null; user: User | null };

const initialState: AuthState = {
  token: localStorage.getItem('token'),
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
};

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (s, a: PayloadAction<{ token: string; user: User }>) => {
      s.token = a.payload.token;
      s.user = a.payload.user;
      localStorage.setItem('token', a.payload.token);
      localStorage.setItem('user', JSON.stringify(a.payload.user));
    },
    logout: (s) => {
      s.token = null;
      s.user = null;
      localStorage.clear();
    },
  },
});

export const { setCredentials, logout } = slice.actions;
export default slice.reducer;
