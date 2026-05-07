import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UserType } from '../../types/user';

type AppState = {
  user: UserType | null;
};

const initialState: AppState = {
  user: null
};

const todoSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ login: string; password: string; }>) => {

    },
    register: (state, action: PayloadAction<{ login: string; password: string; }>) => {

    },
  },
});

export const { login, register } =
  todoSlice.actions;
export default todoSlice.reducer;
