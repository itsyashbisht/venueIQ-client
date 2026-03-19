import { configureStore } from '@reduxjs/toolkit';
import planReducer from './Slices/plan.slice.js';

const store = configureStore({
  reducer: {
    plan: planReducer,
  },
});

export default store;
