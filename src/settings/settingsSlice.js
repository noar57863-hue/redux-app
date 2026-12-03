import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  language: 'he',   // 'he' או 'en'
  theme: 'light',   // 'light' או 'dark'
  fontSize: 16,     // טווח מותר: 10 עד 30
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    toggleLanguage: (state) => {
      state.language = state.language === 'he' ? 'en' : 'he';
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setFontSize: (state, action) => {
      const newSize = Number(action.payload);
      if (newSize >= 10 && newSize <= 30) {
        state.fontSize = newSize;
      }
    },
    resetSettings: () => initialState,
  },
});

export const {
  toggleLanguage,
  toggleTheme,
  setFontSize,
  resetSettings,
} = settingsSlice.actions;

export default settingsSlice.reducer;