import {createSlice} from '@reduxjs/toolkit';

const appSlice = createSlice({
  name: 'app',
  initialState: {
    theme: 'automatic',
    loadingShare: false,
  },
  reducers: {
    setTheme: (state, action) => {
      const {theme} = action.payload;
      state.theme = theme;
    },
    setLoadingShare: (state, action) => {
      const {loadingShare} = action.payload;
      state.loadingShare = loadingShare;
    },
  },
});

export const {setTheme, setLoadingShare} = appSlice.actions;
export default appSlice.reducer;
