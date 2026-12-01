import { createSlice } from '@reduxjs/toolkit';

interface UiState {
  /** الـ Preloader خلص؟ (الـ Hero بيستنى ده علشان يبدأ أنيميشن الدخول) */
  introDone: boolean;
  menuOpen: boolean;
}

const initialState: UiState = {
  introDone: false,
  menuOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    finishIntro: (state) => {
      state.introDone = true;
    },
    toggleMenu: (state) => {
      state.menuOpen = !state.menuOpen;
    },
    closeMenu: (state) => {
      state.menuOpen = false;
    },
  },
});

export const { finishIntro, toggleMenu, closeMenu } = uiSlice.actions;
export default uiSlice.reducer;
