import { configureStore } from '@reduxjs/toolkit';
import appReducer from './app.js';

const store = configureStore({
  reducer: {
    app: appReducer,
  },
});

export default store;
